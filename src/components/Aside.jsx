
const Aside = ()=>{
    return(
        <aside>
            <h3 className="font-semibold mb-2">ماذا يتوقع جافاسكربت أن يفعل؟</h3>

            <ul className="text-slate-500 dark:text-slate-400 leading-loose text-sm">
                <li>قراءة قيمة amount واختيار العملات.</li>
                <li>تنفيذ الجلب عند الضغط على زر التحويل.</li>
                <li>زر swap يعكس العملات.</li>
                <li>زر clear يمسح المدخلات.</li>
                <li>عرض معلومات الأسعار في rates-info.</li>
            </ul>
        </aside>
    );
}

export default Aside;