(function(){
  'use strict';

  const STORAGE_KEY='yoldosh_profile_v1';
  const buttons=[...document.querySelectorAll('.profile-btn')];
  if(!buttons.length) return;
  const t=key=>T(key);
  const firebaseConfig={
    apiKey:'AIzaSyDXpSLcuOvs4Fji8cFHjrdPyA0_y7PaazE',
    authDomain:'yoldosh-z.firebaseapp.com',
    projectId:'yoldosh-z',
    storageBucket:'yoldosh-z.firebasestorage.app',
    messagingSenderId:'985770648207',
    appId:'1:985770648207:web:0db828074eafd39b9306fa'
  };
  const googleClientId='985770648207-slc7i95445u08c7fm926l87vp4rdium7.apps.googleusercontent.com';

  let profile=readProfile();
  let dialog=null;
  let selectedPhoto=null;
  let selectedAvatar=null;
  let photoProcessing=false;
  let photoProcessId=0;
  let firebaseAuth=null;
  let firebaseFirestore=null;
  let googleOneTapInitialized=false;
  let googleSignInCountListenerInitialized=false;

  if(window.firebase?.apps){
    try{
      const app=window.firebase.apps.length
        ? window.firebase.app()
        : window.firebase.initializeApp(firebaseConfig);
      firebaseAuth=app.auth();
      if(window.firebase.firestore) firebaseFirestore=window.firebase.firestore();
    }catch(error){
      console.error('Firebase Authentication ishga tushmadi.',error);
    }
  }

  const avatarColors=[
    ['#D7F7E8','#2F7D5B','#8ED8B8'],
    ['#FFE7C7','#A05A24','#F5B46B'],
    ['#E7E2FF','#5A4A9D','#A99BDF'],
    ['#FFDCE3','#A54863','#F59AAE'],
    ['#D8EBFF','#3A6795','#94BDE5'],
    ['#FFF0BA','#92720E','#E7C95C'],
    ['#DDF4F3','#2D7775','#82C8C5'],
    ['#E9DFC8','#74613D','#C2AD7C']
  ];

  function avatarDataUrl(index){
    const safeIndex=((index%avatarColors.length)+avatarColors.length)%avatarColors.length;
    const [background,face,hair]=avatarColors[safeIndex];
    const svg=[
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">',
      '<circle cx="48" cy="48" r="48" fill="'+background+'"/>',
      '<circle cx="48" cy="42" r="22" fill="'+face+'"/>',
      '<path d="M26 40c1-21 12-30 23-30 15 0 24 10 24 26-8-7-15-11-24-11-9 0-16 4-23 15z" fill="'+hair+'"/>',
      '<circle cx="40" cy="44" r="2" fill="#fff"/>',
      '<circle cx="56" cy="44" r="2" fill="#fff"/>',
      '<path d="M39 54c5 5 13 5 18 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
      '<path d="M18 96c3-21 15-31 30-31s27 10 30 31z" fill="'+hair+'"/>',
      '</svg>'
    ].join('');
    return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg);
  }

  function avatarIndexFromPhoto(photo){
    if(typeof photo==='string'){
      for(let i=0;i<avatarColors.length;i++){
        if(photo===avatarDataUrl(i)) return i;
      }
    }
    return -1;
  }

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
      +'<div class="profile-google-count">'+t('profileGoogleSignInCount')+': <strong>0</strong></div>'
      +'<form class="profile-form">'
      +'<div class="profile-preview" aria-hidden="true"><i class="fa-solid fa-user"></i></div>'
      +'<input class="profile-photo-input" id="profilePhoto" type="file" accept="image/jpeg,image/png,image/webp">'
      +'<label class="profile-photo-label" for="profilePhoto">'+t('profilePhoto')+'</label>'
      +'<div class="profile-avatar-section">'
      +'<div class="profile-avatar-title">'+t('profileAvatar')+'</div>'
      +'<div class="profile-avatar-grid" role="radiogroup" aria-label="'+t('profileAvatar')+'"></div>'
      +'</div>'
      +'<label for="profileName">'+t('firstName')+'</label>'
      +'<input id="profileName" name="name" type="text" autocomplete="given-name" maxlength="50" required>'
      +'<label for="profileSurname">'+t('lastName')+'</label>'
      +'<input id="profileSurname" name="surname" type="text" autocomplete="family-name" maxlength="50" required>'
      +'<div class="profile-error" role="alert" aria-live="polite"></div>'
      +'<button type="button" class="profile-google-login"><i class="fa-brands fa-google" aria-hidden="true"></i><span>'+t('profileGoogleLogin')+'</span></button>'
      +'<div class="profile-google-fallback" hidden></div>'
      +'<button type="submit" class="profile-save">'+t('saveProfile')+'</button>'
      +'<button type="button" class="profile-exit" hidden>'+t('exitProfile')+'</button>'
      +'</form></div>';

    document.body.appendChild(dialog);
    const form=dialog.querySelector('.profile-form');
    dialog.querySelector('.profile-close').addEventListener('click',()=>dialog.close());
    dialog.querySelector('.profile-exit').addEventListener('click',clearProfile);
    dialog.querySelector('.profile-google-login').addEventListener('click',signInWithGoogle);
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
    dialog.querySelector('#profilePhoto').addEventListener('change',previewPhoto);
    renderAvatarGrid();
    form.addEventListener('submit',saveProfile);
    return dialog;
  }

  function applyGoogleProfile(user){
    const fullName=(user.displayName||'').trim();
    const nameParts=fullName.split(/\s+/).filter(Boolean);
    const name=nameParts.shift()||'';
    if(!name) return false;
    const googleProfile={
      name,
      surname:nameParts.join(' '),
      photo:user.photoURL||'',
      googleUid:user.uid,
      email:user.email||''
    };
    profile=googleProfile;
    renderButton();
    try{
      localStorage.setItem(STORAGE_KEY,JSON.stringify(googleProfile));
    }catch(error){
      console.warn('Google profilini saqlab boʻlmadi.',error);
      if(dialog) dialog.querySelector('.profile-error').textContent=t('profileSaveFailed');
    }
    if(dialog){
      selectedPhoto=null;
      selectedAvatar=avatarIndexFromPhoto(googleProfile.photo);
      photoProcessing=false;
      photoProcessId++;
      dialog.querySelector('#profileName').value=googleProfile.name;
      dialog.querySelector('#profileSurname').value=googleProfile.surname;
      dialog.querySelector('.profile-exit').hidden=false;
      showPreview(googleProfile.photo);
      updateAvatarSelection();
    }
    return true;
  }

  function showGoogleError(message){
    if(!dialog) createDialog();
    if(!dialog.open) dialog.showModal();
    const error=dialog.querySelector('.profile-error');
    error.textContent=message;
  }

  function googleAuthErrorMessage(error){
    if(['auth/unauthorized-domain','auth/operation-not-supported-in-this-environment'].includes(error.code)){
      return t('profileGoogleDomain');
    }
    if(error.code==='auth/api-key-not-valid.-please-pass-a-valid-api-key'){
      return t('profileGoogleInvalidKey');
    }
    if(error.code==='auth/operation-not-allowed'){
      return t('profileGoogleProviderDisabled');
    }
    return t('profileGoogleFailed');
  }

  function updateGoogleSignInCount(count){
    if(!dialog) return;
    const value=dialog.querySelector('.profile-google-count strong');
    if(value) value.textContent=Number.isFinite(count)?String(count):'0';
  }

  async function countGoogleSignIn(){
    if(!firebaseFirestore) return;
    try{
      await firebaseFirestore.collection('analytics').doc('googleSignIns').set({
        count:window.firebase.firestore.FieldValue.increment(1),
        updatedAt:window.firebase.firestore.FieldValue.serverTimestamp()
      },{merge:true});
    }catch(error){
      console.error('Google kirishlar sonini saqlab boʻlmadi.',error);
    }
  }

  async function decrementGoogleSignIn(){
    if(!firebaseFirestore) return;
    try{
      await firebaseFirestore.runTransaction(async transaction=>{
        const reference=firebaseFirestore.collection('analytics').doc('googleSignIns');
        const snapshot=await transaction.get(reference);
        const currentCount=Math.max(0,Number(snapshot.data()?.count)||0);
        transaction.set(reference,{
          count:Math.max(0,currentCount-1),
          updatedAt:window.firebase.firestore.FieldValue.serverTimestamp()
        },{merge:true});
      });
    }catch(error){
      console.error('Google kirishlar sonini kamaytirib boʻlmadi.',error);
    }
  }

  function listenForGoogleSignInCount(){
    if(!firebaseFirestore||googleSignInCountListenerInitialized) return;
    googleSignInCountListenerInitialized=true;
    firebaseFirestore.collection('analytics').doc('googleSignIns').onSnapshot(snapshot=>{
      updateGoogleSignInCount(snapshot.data()?.count||0);
    },error=>{
      console.warn('Google kirishlar sonini o‘qib boʻlmadi.',error);
    });
  }

  async function handleGoogleCredential(response){
    try{
      if(!response?.credential){
        setStatus(t('profileGoogleFailed'));
        showGoogleError(t('profileGoogleFailed'));
        return;
      }
      const credential=window.firebase.auth.GoogleAuthProvider.credential(response.credential);
      const result=await firebaseAuth.signInWithCredential(credential);
      if(!result.user||!applyGoogleProfile(result.user)){
        setStatus(t('profileGoogleFailed'));
        showGoogleError(t('profileGoogleNameMissing'));
        return;
      }
      await countGoogleSignIn();
      setStatus(t('profileGoogleSignedIn'));
      if(dialog?.open) dialog.close();
    }catch(signInError){
      console.error('Google orqali kirib boʻlmadi.',signInError);
      setStatus(t('profileGoogleFailed'));
      showGoogleError(googleAuthErrorMessage(signInError));
    }
  }

  function showGoogleButtonFallback(){
    const button=dialog.querySelector('.profile-google-login');
    const fallback=dialog.querySelector('.profile-google-fallback');
    if(!button||!fallback||fallback.dataset.rendered==='true') return;

    try{
      fallback.hidden=false;
      const width=Math.min(400,Math.floor(fallback.getBoundingClientRect().width));
      window.google.accounts.id.renderButton(fallback,{
        type:'standard',
        theme:'outline',
        size:'large',
        text:'signin_with',
        shape:'rectangular',
        logo_alignment:'left',
        width
      });
      fallback.dataset.rendered='true';
      button.remove();
    }catch(error){
      fallback.hidden=true;
      console.error('Google kirish tugmasini chiqarib boʻlmadi.',error);
    }
  }

  async function signInWithGoogleRedirect(){
    const error=dialog.querySelector('.profile-error');
    error.textContent='';
    setStatus(t('profileGoogleSigningIn'));
    try{
      const provider=new window.firebase.auth.GoogleAuthProvider();
      await firebaseAuth.signInWithRedirect(provider);
    }catch(signInError){
      console.error('Google orqali kirib boʻlmadi.',signInError);
      setStatus(t('profileGoogleFailed'));
      showGoogleError(googleAuthErrorMessage(signInError));
    }
  }

  function signInWithGoogle(){
    const error=dialog.querySelector('.profile-error');
    error.textContent='';
    if(!firebaseAuth){
      error.textContent=t('profileGoogleUnavailable');
      return;
    }
    if(window.matchMedia('(max-width: 760px)').matches){
      signInWithGoogleRedirect();
      return;
    }
    if(!window.google?.accounts?.id){
      error.textContent=t('profileGoogleUnavailable');
      return;
    }
    if(dialog.contains(document.activeElement)) document.activeElement.blur();
    dialog.close();
    setStatus(t('profileGoogleSigningIn'));
    try{
      if(!googleOneTapInitialized){
        window.google.accounts.id.initialize({
          client_id:googleClientId,
          callback:handleGoogleCredential,
          auto_select:false,
          cancel_on_tap_outside:true,
          context:'signin',
          itp_support:true,
          use_fedcm_for_button:true
        });
        googleOneTapInitialized=true;
      }
      window.google.accounts.id.prompt(notification=>{
        if(notification.isSkippedMoment()){
          console.warn('Google One Tap koʻrsatilmagan.');
          setStatus(t('profileGoogleFailed'));
          showGoogleError(t('profileGooglePromptUnavailable'));
          showGoogleButtonFallback();
        }
      });
    }catch(promptError){
      console.error('Google One Tap ochilmadi.',promptError);
      setStatus(t('profileGoogleFailed'));
      showGoogleError(t('profileGoogleFailed'));
      showGoogleButtonFallback();
    }
  }

  function renderAvatarGrid(){
    if(!dialog) return;
    const grid=dialog.querySelector('.profile-avatar-grid');
    grid.replaceChildren();
    avatarColors.forEach((_,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='profile-avatar-option';
      button.setAttribute('role','radio');
      button.setAttribute('aria-label',t('profileAvatar')+' '+(index+1));
      button.dataset.avatarIndex=String(index);
      const image=document.createElement('img');
      image.src=avatarDataUrl(index);
      image.alt='';
      button.appendChild(image);
      button.addEventListener('click',()=>selectAvatar(index));
      grid.appendChild(button);
    });
  }

  function openDialog(){
    if(!dialog) createDialog();
    listenForGoogleSignInCount();
    selectedPhoto=null;
    selectedAvatar=avatarIndexFromPhoto(profile?.photo);
    photoProcessing=false;
    photoProcessId++;
    dialog.querySelector('#profileName').value=profile?.name||'';
    dialog.querySelector('#profileSurname').value=profile?.surname||'';
    dialog.querySelector('#profilePhoto').value='';
    dialog.querySelector('.profile-error').textContent='';
    dialog.querySelector('.profile-exit').hidden=!profile;
    showPreview(profile?.photo||'');
    updateAvatarSelection();
    dialog.showModal();
    if(window.matchMedia('(min-width: 761px)').matches){
      dialog.querySelector('#profileName').focus();
    }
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
    selectedAvatar=null;
    updateAvatarSelection();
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

  function selectAvatar(index){
    selectedAvatar=index;
    selectedPhoto=null;
    photoProcessing=false;
    photoProcessId++;
    dialog.querySelector('#profilePhoto').value='';
    dialog.querySelector('.profile-error').textContent='';
    showPreview(avatarDataUrl(index));
    updateAvatarSelection();
  }

  function updateAvatarSelection(){
    if(!dialog) return;
    dialog.querySelectorAll('.profile-avatar-option').forEach((button)=>{
      const selected=Number(button.dataset.avatarIndex)===selectedAvatar;
      button.classList.toggle('selected',selected);
      button.setAttribute('aria-checked',selected?'true':'false');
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
      const photo=selectedAvatar!==null && selectedAvatar>=0
        ? avatarDataUrl(selectedAvatar)
        : selectedPhoto||profile?.photo||'';
      const nextProfile={
        name,
        surname,
        photo,
        googleUid:firebaseAuth?.currentUser?.uid||profile?.googleUid||'',
        email:firebaseAuth?.currentUser?.email||profile?.email||''
      };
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

  async function clearProfile(){
    const exitButton=dialog.querySelector('.profile-exit');
    exitButton.disabled=true;
    try{
      if(firebaseAuth?.currentUser) await firebaseAuth.signOut();
      localStorage.removeItem(STORAGE_KEY);
      profile=null;
      selectedPhoto=null;
      renderButton();
      dialog.close();
      setStatus(t('profileCleared'));
    }catch(error){
      dialog.querySelector('.profile-error').textContent=firebaseAuth?.currentUser
        ? t('profileGoogleSignOutFailed')
        : t('profileSaveFailed');
      console.warn('Profildan chiqib boʻlmadi.',error);
    }finally{
      exitButton.disabled=false;
    }
  }

  buttons.forEach(button=>button.addEventListener('click',openDialog));
  renderButton();
  if(firebaseAuth){
    firebaseAuth.getRedirectResult().then(async result=>{
      if(!result?.user) return;
      if(!applyGoogleProfile(result.user)){
        setStatus(t('profileGoogleNameMissing'));
        showGoogleError(t('profileGoogleNameMissing'));
        return;
      }
      await countGoogleSignIn();
      setStatus(t('profileGoogleSignedIn'));
    }).catch(error=>{
      console.error('Google qayta yoʻnaltirish natijasini oʻqib boʻlmadi.',error);
    });
    firebaseAuth.onAuthStateChanged(user=>{
      if(!user||profile?.googleUid===user.uid) return;
      if(!applyGoogleProfile(user)){
        console.warn('Google profilidan ism olinmadi.');
      }
    });
  }
})();


