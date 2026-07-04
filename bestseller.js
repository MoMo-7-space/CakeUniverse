
    
        // (က) Cake Detail Modal ပွင့်လာသည့်အခါ ဒေတာများ လှမ်းထည့်ပေးခြင်း
        const cakeDetailModal = document.getElementById('cakeDetailModal');
        cakeDetailModal.addEventListener('show.bs.modal', function (event) {
            const card = event.relatedTarget; 
            const title = card.getAttribute('data-title');
            const price = card.getAttribute('data-price');
            const img = card.getAttribute('data-img');
            const desc = card.getAttribute('data-desc');
            
            document.getElementById('modalCakeImg').src = img;
            document.getElementById('modalCakeTitle').textContent = title;
            document.getElementById('modalCakeDesc').textContent = desc;
            
            const orderBtn = document.getElementById('modalOrderBtn');
            orderBtn.setAttribute('data-current-title', title);
            orderBtn.setAttribute('data-current-img', img);
        });

        // (ခ) Order Form Modal ပွင့်လာသည့်အခါ Dynamic အချက်အလက်များ ထည့်သွင်းခြင်း
        const orderFormModal = document.getElementById('orderFormModal');
        orderFormModal.addEventListener('show.bs.modal', function () {
            const orderBtn = document.getElementById('modalOrderBtn');
            const currentTitle = orderBtn.getAttribute('data-current-title');
            const currentImg = orderBtn.getAttribute('data-current-img');
            
            document.getElementById('formCakeTitleDisplay').textContent = currentTitle;
            document.getElementById('hiddenCakeName').value = currentTitle;
            document.getElementById('hiddenCakeImage').value = window.location.origin + '/' + currentImg;
        });

        // (ဂ) Formspree Default Page သို့ မသွားဘဲ AJAX ဖြင့် ပို့ဆောင်ပြီး Success Pop-up ပြသခြင်း
        const orderForm = document.getElementById('cakeOrderForm');
        if (orderForm) {
            orderForm.addEventListener('submit', function(event) {
                event.preventDefault(); 
                
                const submitBtn = orderForm.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...`;

                const data = new FormData(event.target);

                fetch(event.target.action, {
                    method: 'POST',
                    body: data,
                    headers: { 'Accept': 'application/json' }
                }).then(response => {
                    if (response.ok) {
                        const currentOrderModal = bootstrap.Modal.getInstance(document.getElementById('orderFormModal'));
                        if (currentOrderModal) currentOrderModal.hide();

                        const successModal = new bootstrap.Modal(document.getElementById('successOrderModal'));
                        successModal.show();

                        orderForm.reset(); 
                    } else {
                        alert('တစ်ခုခု မှားယွင်းနေပါသည်။ ပြန်လည်ကြိုးစားပေးပါဦးရှင်။');
                    }
                }).catch(error => {
                    alert('အင်တာနက်လိုင်း ချိတ်ဆက်မှု အခက်အခဲရှိနေပါသည်၊၊');
                }).finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                });
            });
        }