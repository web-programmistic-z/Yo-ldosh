(function(){
  'use strict';

  const STORAGE_KEY='yoldosh_profile_v1';
  const buttons=[...document.querySelectorAll('.profile-btn')];
  if(!buttons.length) return;
  const t=key=>T(key);

  let profile=readProfile();
  let dialog=null;
  let selectedPhoto=null;
  let photoProcessing=false;
  let photoProcessId=0;

  function readProfile(){
    try{
      const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
      return saved && typeof saved.name==='string' && typeof saved.surname==='string'
        ? saved
        : null;
    }catch(error){
      console.warn('Profilni oʻqib boʻlmadi.',error);
      return null;
    }
  }

  function setStatus(message){
    const status=document.getElementById('status');
    if(status) status.textContent=message;
  }

  function renderButton(){
    const fullName=profile ? `${profile.name} ${profile.surname}`.trim() : '';
    buttons.forEach(button=>{
      button.classList.toggle('has-profile',Boolean(profile));
      button.title=fullName||t('profileTitle');
      button.setAttribute('aria-label',fullName||t('profileTitle'));
      button.dataset.tooltip=button.title;
      button.replaceChildren();

      if(profile && profile.photo){
        const image=document.createElement('img');
        image.src=profile.photo;
        image.alt=fullName;
        button.appendChild(image);
      }else if(profile){
        const initials=document.createElement('span');
        initials.textContent=(profile.name.charAt(0)+profile.surname.charAt(0)).toLocaleUpperCase();
        button.appendChild(initials);
      }else{
        const icon=document.createElement('i');
        icon.className='fa-solid fa-user';
        icon.setAttribute('aria-hidden','true');
        button.appendChild(icon);
      }
    });
  }

  function createDialog(){
    dialog=document.createElement('dialog');
    dialog.className='profile-dialog';
    dialog.setAttribute('aria-labelledby','profileTitle');
    dialog.innerHTML=
      '<div class="profile-content">'
      +'<button type="button" class="profile-close" aria-label="'+t('close')+'">×</button>'
      +'<h2 id="profileTitle">'+t('profileTitle')+'</h2>'
      +'<p>'+t('profileDescription')+'</p>'
      +'<form class="profile-form">'
      +'<div class="profile-preview" aria-hidden="true"><i class="fa-solid fa-user"></i></div>'
      +'<input class="profile-photo-input" id="profilePhoto" type="file" accept="image/jpeg,image/png,image/webp">'
      +'<label class="profile-photo-label" for="profilePhoto">'+t('profilePhoto')+'</label>'
      +'<label for="profileName">'+t('firstName')+'</label>'
      +'<input id="profileName" name="name" type="text" autocomplete="given-name" maxlength="50" required>'
      +'<label for="profileSurname">'+t('lastName')+'</label>'
      +'<input id="profileSurname" name="surname" type="text" autocomplete="family-name" maxlength="50" required>'
      +'<div class="profile-error" role="alert" aria-live="polite"></div>'
      +'<button type="submit" class="profile-save">'+t('saveProfile')+'</button>'
      +'<button type="button" class="profile-exit" hidden>'+t('exitProfile')+'</button>'
      +'</form></div>';

    document.body.appendChild(dialog);
    const form=dialog.querySelector('.profile-form');
    dialog.querySelector('.profile-close').addEventListener('click',()=>dialog.close());
    dialog.querySelector('.profile-exit').addEventListener('click',clearProfile);
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
    dialog.querySelector('#profilePhoto').addEventListener('change',previewPhoto);
    form.addEventListener('submit',saveProfile);
    return dialog;
  }

  function openDialog(){
    if(!dialog) createDialog();
    selectedPhoto=null;
    photoProcessing=false;
    photoProcessId++;
    dialog.querySelector('#profileName').value=profile?.name||'';
    dialog.querySelector('#profileSurname').value=profile?.surname||'';
    dialog.querySelector('#profilePhoto').value='';
    dialog.querySelector('.profile-error').textContent='';
    dialog.querySelector('.profile-exit').hidden=!profile;
    showPreview(profile?.photo||'');
    dialog.showModal();
    dialog.querySelector('#profileName').focus();
  }

  function showPreview(source){
    const preview=dialog.querySelector('.profile-preview');
    preview.replaceChildren();
    if(source){
      const image=document.createElement('img');
      image.src=source;
      image.alt='';
      preview.appendChild(image);
    }else{
      const icon=document.createElement('i');
      icon.className='fa-solid fa-user';
      preview.appendChild(icon);
    }
  }

  function previewPhoto(event){
    const file=event.target.files && event.target.files[0];
    if(!file) return;
    const error=dialog.querySelector('.profile-error');
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)){
      selectedPhoto=null;
      event.target.value='';
      error.textContent=t('profilePhotoType');
      return;
    }
    if(file.size>5*1024*1024){
      selectedPhoto=null;
      event.target.value='';
      error.textContent=t('profilePhotoSize');
      return;
    }
    selectedPhoto=file;
    error.textContent='';
    const processId=++photoProcessId;
    photoProcessing=true;
    resizePhoto(file).then(photo=>{
      if(processId!==photoProcessId) return;
      selectedPhoto=photo;
      showPreview(photo);
    }).catch(photoError=>{
      if(processId!==photoProcessId) return;
      selectedPhoto=null;
      error.textContent=photoError.message;
    }).finally(()=>{
      if(processId===photoProcessId) photoProcessing=false;
    });
  }

  function resizePhoto(file){
    return new Promise((resolve,reject)=>{
      const objectUrl=URL.createObjectURL(file);
      const image=new Image();
      image.onload=()=>{
        try{
          const scale=Math.min(1,320/Math.max(image.naturalWidth,image.naturalHeight));
          const canvas=document.createElement('canvas');
          canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
          canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
          const context=canvas.getContext('2d');
          if(!context) throw new Error(t('profilePhotoPrepare'));
          context.drawImage(image,0,0,canvas.width,canvas.height);
          resolve(canvas.toDataURL('image/jpeg',0.82));
        }catch(error){
          reject(error);
        }finally{
          URL.revokeObjectURL(objectUrl);
        }
      };
      image.onerror=()=>{
        URL.revokeObjectURL(objectUrl);
        reject(new Error(t('profilePhotoRead')));
      };
      image.src=objectUrl;
    });
  }

  async function saveProfile(event){
    event.preventDefault();
    const form=event.currentTarget;
    const error=dialog.querySelector('.profile-error');
    const saveButton=dialog.querySelector('.profile-save');
    const name=form.elements.name.value.trim();
    const surname=form.elements.surname.value.trim();
    error.textContent='';
    if(!name||!surname){
      error.textContent=t('profileNameRequired');
      return;
    }
    if(photoProcessing){
      error.textContent=t('profilePhotoWait');
      return;
    }

    saveButton.disabled=true;
    saveButton.textContent=t('profileSaving');
    try{
      const photo=selectedPhoto||profile?.photo||'';
      const nextProfile={name,surname,photo};
      localStorage.setItem(STORAGE_KEY,JSON.stringify(nextProfile));
      profile=nextProfile;
      renderButton();
      dialog.close();
      setStatus(t('profileSaved'));
    }catch(saveError){
      error.textContent=saveError instanceof DOMException && saveError.name==='QuotaExceededError'
        ? t('profileStorageFull')
        : saveError.message||t('profileSaveFailed');
    }finally{
      saveButton.disabled=false;
      saveButton.textContent=t('saveProfile');
    }
  }

  function clearProfile(){
    try{
      localStorage.removeItem(STORAGE_KEY);
      profile=null;
      selectedPhoto=null;
      renderButton();
      dialog.close();
      setStatus(t('profileCleared'));
    }catch(error){
      dialog.querySelector('.profile-error').textContent=t('profileSaveFailed');
      console.warn('Profilni oʻchirib boʻlmadi.',error);
    }
  }

  buttons.forEach(button=>button.addEventListener('click',openDialog));
  renderButton();
})();
