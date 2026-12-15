/* ===== تنظیمات سایت: اطلاعات تماس و تصاویر فقط از همین‌جا ویرایش می‌شوند ===== */
const SITE={
 name:'مدرسه‌یار و حساب',
 phone:'09361239027',        // شماره تماس
 whatsapp:'989361239027',    // شماره واتساپ با کد کشور و بدون صفر/+ (تأیید شود)
 email:'',                   // ایمیل (خالی = نمایش داده نمی‌شود)
 address:'',                 // نشانی (خالی = نمایش داده نمی‌شود)
 social:[{t:'پیام‌رسان بله',u:'https://ble.ir/mahdi28884'}],
 /* تصاویر گالری: فایل را در assets/img بگذارید و اینجا اضافه کنید. مثال: {src:'assets/img/report.webp',alt:'گزارش بدهکاران'} */
 gallery:{madrasehyar:[],hesab:[]}
};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fa=s=>String(s).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
const en=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const PAGES=[['index.html','خانه'],['madrasehyar.html','مدرسه‌یار'],['hesab.html','حساب'],['about.html','درباره ما'],['contact.html','تماس با ما']];
const page=document.body.dataset.page;
$('#hdr').innerHTML='<div class="wrap bar"><a class="brand" href="index.html">'+esc(SITE.name)+'</a><nav aria-label="منوی اصلی">'+PAGES.map(p=>'<a href="'+p[0]+'"'+(p[0]===page?' aria-current="page"':'')+'>'+p[1]+'</a>').join('')+'</nav></div>';
$('#ftr').innerHTML='<div class="wrap fgrid"><div><h3>'+esc(SITE.name)+'</h3><p>راهکارهای نرم‌افزاری ساده و کاربردی.</p></div><div><h3>صفحات</h3><ul>'+PAGES.map(p=>'<li><a href="'+p[0]+'">'+p[1]+'</a></li>').join('')+'</ul></div><div><h3>تماس</h3><ul><li><a href="tel:'+SITE.phone+'" dir="ltr">'+fa(SITE.phone)+'</a></li>'+(SITE.whatsapp?'<li><a href="https://wa.me/'+SITE.whatsapp+'" rel="noopener">واتساپ</a></li>':'')+(SITE.email?'<li><a href="mailto:'+esc(SITE.email)+'">'+esc(SITE.email)+'</a></li>':'')+SITE.social.map(s=>'<li><a href="'+esc(s.u)+'" rel="noopener">'+esc(s.t)+'</a></li>').join('')+(SITE.address?'<li>'+esc(SITE.address)+'</li>':'')+'</ul></div></div><div class="wrap" style="margin-top:20px;font-size:14px">© '+fa(new Date().getFullYear())+' '+esc(SITE.name)+'. تمام حقوق محفوظ است.</div>';
/* گالری و نمایش بزرگ‌تر تصویر */
const dlg=document.createElement('dialog');dlg.innerHTML='<form method="dialog"><button>بستن</button></form><img alt="">';document.body.appendChild(dlg);
$$('[data-gallery]').forEach(el=>{const list=SITE.gallery[el.dataset.gallery]||[];
 if(!list.length){el.innerHTML=[1,2,3,4,5,6].map(n=>'<button class="ph" type="button" tabindex="-1" aria-hidden="true"><div class="shot">جای تصویر '+fa(n)+'<br>(پس از دریافت تصاویر واقعی)</div></button>').join('');return}
 el.innerHTML=list.map((g,i)=>'<button type="button" data-i="'+i+'" aria-label="نمایش بزرگ‌تر: '+esc(g.alt)+'"><div class="shot"><img src="'+esc(g.src)+'" alt="'+esc(g.alt)+'" loading="lazy"></div></button>').join('');
 el.onclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;const g=list[b.dataset.i],im=$('img',dlg);im.src=g.src;im.alt=g.alt;dlg.showModal()}});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
/* فرم‌ها: اعتبارسنجی و ارسال از مسیر واتساپ (سایت ثابت است و سرور ندارد) */
$$('form[data-form]').forEach(f=>{const st=$('.st',f);f.addEventListener('submit',e=>{e.preventDefault();
 if($('.hp input',f)&&$('.hp input',f).value)return;
 const v=n=>(f.elements[n]?f.elements[n].value:'').trim(),errs=[];const ph=en(v('phone')).replace(/[\s-]/g,'');
 if(v('name').length<2)errs.push('نام را وارد کنید.');
 if(!/^(\+98|0098|0)?9\d{9}$/.test(ph))errs.push('شماره موبایل را درست وارد کنید (مثال: ۰۹۱۲۱۲۳۴۵۶۷).');
 if(f.elements.message&&v('message').length<5)errs.push('متن پیام را بنویسید.');
 st.className='err';if(errs.length){st.textContent=errs.join(' ');return}
 if(!SITE.whatsapp){st.textContent='ارسال فعلاً ممکن نیست؛ لطفاً تماس بگیرید: '+fa(SITE.phone);return}
 const txt=[f.dataset.subject,'نام: '+v('name'),'تلفن: '+ph,f.elements.message?'پیام: '+v('message'):''].filter(Boolean).join('\n');
 window.open('https://wa.me/'+SITE.whatsapp+'?text='+encodeURIComponent(txt),'_blank','noopener');
 st.className='ok';st.textContent='پیام شما آماده ارسال است؛ در واتساپ دکمه ارسال را بزنید.';f.reset()})});
