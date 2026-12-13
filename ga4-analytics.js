/* SIZE UP. — analytics is off until a visitor opts in. No marketing tags. */
(() => {
  'use strict';
  const id='G-NC62RF7YR9';
  const key='sizeup_analytics_consent_v1';
  const refKey='sizeup_analytics_screen_v1';
  const measurementHost='https://www.googletagmanager.com';
  const archiveRoot='https://anagrams-code.github.io/Sizeup/';
  let enabled=false, started=false, view, panel, manage, notice;
  const ready = typeof window.fetch === 'function';
  const local=()=>{try{return localStorage.getItem(key)}catch{return null}};
  const setLocal=v=>{try{localStorage.setItem(key,v)}catch{}};
  const externalReferrer=()=>{
    try {const u=new URL(document.referrer);return /^https?:$/.test(u.protocol)&&u.origin!==location.origin?u.origin+'/':''}
    catch{return ''}
  };
  const utm=new URLSearchParams(location.search);
  const campaign=utm.get('utm_source')==='instagram'&&utm.get('utm_medium')==='organic_social'&&utm.get('utm_campaign')==='profile';
  const pageLocation=path=>{
    const u=new URL(archiveRoot);
    if(campaign){
      u.searchParams.set('utm_source','instagram');
      u.searchParams.set('utm_medium','organic_social');
      u.searchParams.set('utm_campaign','profile');
    }
    if(path!=='/')u.hash=path;
    return u.href;
  };
  const pack=p=>({item_id:p.id,item_name:p.name,item_brand:p.brand,item_category:p.category});
  const send=(event,params={})=>{
    if(!enabled)return;
    tag('event',event,{send_to:id,page_location:view?.location,page_title:view?.title,...params});
  };
  function tag(){(window.dataLayer=window.dataLayer||[]).push(arguments)}
  function measure(v){
    if(!enabled)return;
    let prev='';
    try{prev=sessionStorage.getItem(refKey)||'';sessionStorage.setItem(refKey,v.location)}catch{}
    // A stored referrer is used only on an actual same-origin document transition.
    const sameSiteRef=document.referrer.startsWith(location.origin+'/');
    send('page_view',{page_referrer:v.prev?.location||((sameSiteRef&&prev.startsWith(archiveRoot))?prev:externalReferrer()),screen_path:v.path,sizeup_product_id:v.p?.id});
    if(v.p)send('view_item',{sizeup_product_id:v.p.id,sizeup_purchase_state:v.purchaseState,items:[pack(v.p)]});
    if(v.path==='/items')send('view_item_list',{item_list_id:'catalog',items:v.products.map(pack)});
  }
  function enable(){
    if(!ready||enabled)return;
    enabled=true;window['ga-disable-'+id]=false;
    if(!started){
      tag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      tag('set','allow_google_signals',false);
      tag('set','allow_ad_personalization_signals',false);
    }
    tag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    if(!started){
      started=true;
      tag('js',new Date());
      tag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
        page_location:view?.location||pageLocation('/'),page_referrer:externalReferrer()});
      const s=document.createElement('script');s.async=true;s.src=measurementHost+'/gtag/js?id='+encodeURIComponent(id);document.head.append(s);
    }
    if(view)measure({...view,prev:null});
  }
  function decline(){
    enabled=false;
    window['ga-disable-'+id]=true;
    if(started)tag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    try{
      sessionStorage.removeItem(refKey);
      for(const name of document.cookie.split(';').map(x=>x.split('=')[0].trim()).filter(x=>/^_ga(?:_[A-Za-z0-9]+)?$/.test(x))){
        document.cookie=name+'=; Max-Age=0; Path=/';
        document.cookie=name+'=; Max-Age=0; Path=/; Domain='+location.hostname;
      }
    }catch{}
  }
  function button(label,f){
    const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',f);return b;
  }
  function hide(){panel.hidden=true;manage.focus({preventScroll:true})}
  function consentUI(){
    if(document.getElementById('sizeup-analytics-settings'))return;
    panel=document.createElement('section');
    panel.id='sizeup-analytics-settings';panel.className='sizeup-analytics-settings';panel.hidden=true;
    panel.setAttribute('aria-labelledby','sizeup-consent-title');
    const title=document.createElement('h2');title.id='sizeup-consent-title';title.textContent='アクセス解析の設定';
    const explanation=document.createElement('p');
    explanation.textContent='サイト改善のため、許可した場合のみ Google Analytics を使い、閲覧ページや商品リンクのクリックなどを Google に送信します。広告のための計測は行いません。許可しなくてもサイトをご利用いただけます。';
    const details=document.createElement('p');
    const link=document.createElement('a');link.href='https://policies.google.com/technologies/partner-sites?hl=ja';link.textContent='Googleによるデータの利用';link.target='_blank';link.rel='noopener noreferrer';
    details.append(link);
    notice=document.createElement('p');notice.setAttribute('role','status');
    const controls=document.createElement('div');controls.className='sizeup-consent-controls';
    controls.append(button('許可しない',()=>{setLocal('denied');decline();notice.textContent='現在：許可していません。';hide()}),
      button('許可する',()=>{setLocal('granted');enable();notice.textContent='現在：許可しています。';hide()}));
    panel.append(title,explanation,details,notice,controls);
    manage=button('アクセス解析の設定',()=>{panel.hidden=!panel.hidden;if(!panel.hidden)controls.querySelector('button')?.focus()});
    manage.className='sizeup-consent-manage';
    manage.setAttribute('aria-controls',panel.id);
    let footer=document.querySelector('footer');
    if(!footer){footer=document.createElement('footer');document.body.append(footer)}
    footer.append(manage);
    document.body.append(panel);
    const choice=local();
    if(choice==='granted'){notice.textContent='現在：許可しています。';enable()}
    else if(choice==='denied'){notice.textContent='現在：許可していません。';decline()}
    else panel.hidden=false;
  }
  window.SIZEUP_ANALYTICS=Object.freeze({
    screen(path,p,products=[]){
      if(view?.path===path)return;
      const purchaseState=p?(p.sold?'sold_out':document.querySelector('#app a.buy[href]:not(.disabled)')?'buyable':'coming_soon'):undefined;
      view={path,p,products,purchaseState,location:pageLocation(path),title:p?p.brand+' / '+p.name:'SIZE UP. · '+(path==='/'?'HOME':path.slice(1).toUpperCase()),prev:view?{location:view.location}:null};
      measure(view);
    },
    selection(p){if(view?.path==='/items'||view?.path==='/')send('select_item',{sizeup_product_id:p.id,item_list_id:view.path==='/items'?'catalog':'featured',items:[pack(p)]})},
    buy(href){const p=view?.p;if(!p||p.sold)return;try{if(new URL(p.mercari).href===href)send('mercari_click',{sizeup_product_id:p.id})}catch{}},
    zoom(p){if(view?.p?.id===p.id)send('image_zoom',{sizeup_product_id:p.id})}
  });
  const staticRoute=document.currentScript?.dataset.screen;
  if(staticRoute)window.SIZEUP_ANALYTICS.screen(staticRoute,null);
  consentUI();
})();
