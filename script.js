let yazi = 0;
let tura = 0;
//Yazi tura yazılarının değerini sıfırlıyoruz


let coin = document.querySelector(".coin"); //Burada paraların dönmesi için paraların bulunduğu div'e animasyon uygulayacagız. Burada o div'i ele alıyoruz

let flipBtn = document.querySelector("#flip-button");
let resetBtn = document.querySelector("#reset-button");
//Butonlar ele alınıyor.

flipBtn.addEventListener("click", () => {
    //Döndür butonuna tıkladıgımız andan sonra neler olacagını sırayla yazıyoruz.

    coin.style.animation = "none"; //Eğer halihazırda devam eden bir animasyon varsa onu iptal et.

    let i = Math.floor(Math.random() * 2); //Burada i'ye rastgele olarak 1 veya 0 atıyoruz.(i = 0 ise tura, i = 1 ise yazi)


    if (i) {
        setTimeout(() => {
            coin.style.animation = "spin-yazi 3s forwards"; //i = 1 ise yazı olmalı. O yuzden bizde spin-yazi animasyonunu seçiyoruz yazi dönuyor ve animasyon sonunda forwards ile yazıyı onde tutuyoruz
        }, 100);//100ms bekle ve içindeki fonksiyonu gerçekleştir.
        yazi++;
    }
    else {
        setTimeout(() => {
            coin.style.animation = "spin-tura 3s forwards";
        }, 100);
        tura++;
    }

    setTimeout(updateStats, 3000);

    disableFlipBtn();
    disableResetBtn();




})




function updateStats() {
    document.querySelector("#tura-count").innerHTML = "Tura: " + tura;

    document.querySelector("#yazi-count").innerHTML = "Yazı: " + yazi;
}

function disableFlipBtn() {
    flipBtn.disabled = true;

    setTimeout(() => {
        flipBtn.disabled = false;
    }, 3000)
}


function disableResetBtn() {
    resetBtn.disabled = true;

    setTimeout(() => {
        resetBtn.disabled = false;
    }, 3000)
}



resetBtn.addEventListener("click", () => {
    coin.style.animation = "none";
    yazi = 0;
    tura = 0;
    updateStats();
});