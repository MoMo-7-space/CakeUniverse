const cakeDetailModal = document.getElementById('cakeDetailModal');
        
        // Modal ပွင့်လာခါနီးမှာ နှိပ်လိုက်တဲ့ ကတ်ရဲ့ ဒေတာတွေကို လှမ်းဖတ်ပြီး ထည့်ပေးတာပါ
        cakeDetailModal.addEventListener('show.bs.modal', function (event) {
            const card = event.relatedTarget; // နှိပ်လိုက်သော ကတ်
            
            // ကတ်ထဲက data-attribute တွေကို ဆွဲထုတ်ခြင်း
            const title = card.getAttribute('data-title');
            const price = card.getAttribute('data-price');
            const img = card.getAttribute('data-img');
            const desc = card.getAttribute('data-desc');
            
            // Modal ထဲက Element တွေဆီ ဒေတာထည့်ပေးခြင်း
            document.getElementById('modalCakeImg').src = img;
            document.getElementById('modalCakeTitle').textContent = title;
            document.getElementById('modalCakeDesc').textContent = desc;
            
            // Order Button နှိပ်ရင် အော်ဒါဖောင်ဆီ စာသားတွေပါသွားအောင် သိမ်းထားခြင်း
            const orderBtn = document.getElementById('modalOrderBtn');
            orderBtn.setAttribute('data-current-title', title);
            orderBtn.setAttribute('data-current-img', img);
        });

        // Order Form Modal ပွင့်လာတဲ့အခါ မှာထားတဲ့ ကိတ်မုန့်နာမည်နဲ့ ပုံကို Dynamic ပြောင်းခြင်း
        const orderFormModal = document.getElementById('orderFormModal');
        orderFormModal.addEventListener('show.bs.modal', function () {
            const orderBtn = document.getElementById('modalOrderBtn');
            const currentTitle = orderBtn.getAttribute('data-current-title');
            const currentImg = orderBtn.getAttribute('data-current-img');
            
            // Form ခေါင်းစဉ်မှာ ကိတ်မုန့်နာမည် ပြပေးခြင်း
            document.getElementById('formCakeTitleDisplay').textContent = currentTitle;
            
            // Formspree ထဲ ဒေတာရောက်ဖို့ Hidden Input တွေထဲ တန်ဖိုးထည့်ပေးခြင်း
            document.getElementById('hiddenCakeName').value = currentTitle;
            document.getElementById('hiddenCakeImage').value = window.location.origin + '/' + currentImg;
        });
        // 🚀 Formspree Default Page သို့ မသွားဘဲ ကိုယ်ပိုင် Pop-up ပြသပေးမည့် စနစ်
const orderForm = document.getElementById('cakeOrderForm');

if (orderForm) {
    orderForm.addEventListener('submit', async function(event) {
        // (၁) Formspree Page သပ်သပ်ကြီး ပွင့်သွားခြင်းကို တားဆီးခြင်း
        event.preventDefault(); 
        
        // Confirm Button ကို ခေတ္တ ခလုတ်နှိပ်လို့မရအောင် ပိတ်ပြီး စာသားပြောင်းခြင်း (Loading ပြခြင်း)
        const submitBtn = orderForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...`;

        // (၂) ဖြည့်ထားတဲ့ အချက်အလက်များကို ဆွဲထုတ်ခြင်း
        const formData = new FormData(this);

        try {
            // (၃) အနောက်ကွယ်မှနေ၍ Formspree ဆီသို့ ဒေတာများကို ပို့ဆောင်ခြင်း (Fetch API သုံးထားသည်)
            const response = await fetch(this.action, {
                method: this.method,
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                // (၄) ပို့ဆောင်မှု အောင်မြင်လျှင်: လက်ရှိ Order Form ပေါ့အပ်ကို အရင်ပိတ်သည်
                const currentOrderModal = bootstrap.Modal.getInstance(document.getElementById('orderFormModal'));
                if (currentOrderModal) currentOrderModal.hide();

                // (၅) ပြီးနောက် အဆင့် ၁ မှာ ရေးခဲ့တဲ့ "လှပတဲ့ Success Pop-up" လေးကို အစားထိုး ဖွင့်ပြပေးသည် 🎉
                const successModal = new bootstrap.Modal(document.getElementById('successOrderModal'));
                successModal.show();

                // ဖြည့်ထားတဲ့ Form ထဲက စာသားများကို ပြန်ရှင်းထုတ်ခြင်း (Reset လုပ်ခြင်း)
                orderForm.reset();
            } else {
                alert('တစ်ခုခုမှားယွင်းနေပါသည်။ ပြန်လည်ကြိုးစားပေးပါဦးရှင်။');
            }
        } catch (error) {
            alert('အင်တာနက်လိုင်း ချိတ်ဆက်မှု အခက်အခဲရှိနေပါသည်၊၊');
        } finally {
            // ပို့ပြီးသွားရင် ခလုတ်ကို မူလအတိုင်း ပြန်ပြင်ပေးခြင်း
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });
}