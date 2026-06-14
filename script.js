let cart = [];

/* 🍰 TATLILAR (FULL + EKSİKSİZ) */
const tatli = [
{name:"Bardak şöleni",price:300,img:"img/bardak.jpg"},
{name:"Sponful",price:200,img:"img/sponful.jpg"},
{name:"Helen meyveli waffle",price:250,img:"img/waffle.jpg"},
{name:"Orjinal tereyağlı Ekler kg",price:700,img:"img/ekler.jpg"},
{name:"Kıbrıs tatlısı",price:200,img:"img/kibris.jpg"},
{name:"Kazandibi",price:180,img:"img/kazandibi.jpg"},
{name:"Tavuk göğüsü",price:180,img:"img/tavuk.jpg"},
{name:"Ballı fıstıklı marlenka sıcak servis",price:300,img:"img/marlenka.jpg"},
{name:"San Sebastian",price:250,img:"img/sansebastian.jpg"},
{name:"Cedric Grolet Çeşitleri",price:350,img:"img/grolet.jpg"},
{name:"Magnolia oreo muz çilek lotus",price:200,img:"img/magnolia.jpg"},
{name:"6-7 kişilik pasta",price:750,img:"img/pasta6.jpg"},
{name:"Sufle sıcak servis edilir",price:200,img:"img/sufle.jpg"},
{name:"Dökme Profiterol kg",price:700,img:"img/profiterol.jpg"},
{name:"İzmir bombası adet",price:80,img:"img/izmir.jpg"},
{name:"Traliçe",price:120,img:"img/trilece.jpg"},
{name:"Fıstıklı baklava kg",price:850,img:"img/baklava.jpg"},
{name:"Bol fıstıklı cimcik",price:950,img:"img/cimcik.jpg"},
{name:"Tereyağlı fıstıklı kadayıf kg",price:850,img:"img/kadayif.jpg"},
{name:"Bol cevizli kelebek",price:500,img:"img/kelebek.jpg"},
{name:"Bol cevizli özel",price:500,img:"img/ozel.jpg"},
{name:"Bol fıstıklı özel",price:950,img:"img/ozelfistik.jpg"},
{name:"Bol cevizli kıvrım",price:500,img:"img/kivrim.jpg"},
{name:"Şekerpare sade fındıklı",price:350,img:"img/sekerpare.jpg"},
{name:"Haşhaşlı şekerpare",price:450,img:"img/hashas.jpg"},
{name:"Soğuk baklava fındıklı",price:800,img:"img/sogukfindik.jpg"},
{name:"Soğuk baklava fıstıklı",price:1000,img:"img/sogukfistik.jpg"},
{name:"Rumeli tulumba kg",price:380,img:"img/tulumba.jpg"},
{name:"Küçük tulumba kg",price:380,img:"img/tulumkucuk.jpg"},
{name:"Halka tatlısı adet",price:40,img:"img/halka.jpg"},
{name:"Halka tatlısı kg",price:380,img:"img/halkakg.jpg"},
{name:"Havuç dilimi kg",price:1200,img:"img/havuc.jpg"},
{name:"Havuç dilimi adet",price:300,img:"img/havucadet.jpg"},
{name:"Ekmek kadayıfı kg",price:600,img:"img/ekmekkadayif.jpg"},
{name:"Ekmek kadayıfı Adet",price:850,img:"img/ekmekpasta.jpg"},
{name:"8-10 kişilik pasta",price:1000,img:"img/pasta8.jpg"},
{name:"12-14 kişilik pasta",price:1000,img:"img/pasta14.jpg"},
{name:"Tek kişilik pasta",price:250,img:"img/tekpasta.jpg"},
{name:"Fırın sütlaç",price:150,img:"img/sutlac.jpg"},
{name:"Cheesecake frambuaz limon",price:250,img:"img/cheesecake.jpg"},
{name:"Tiramisu",price:200,img:"img/tiramisu.jpg"}
];

/* 🥤 İÇECEKLER */
const icecek = [
{name:"Çay",price:40,img:"img/cay.jpg"},
{name:"Latte",price:120,img:"img/latte.jpg"},
{name:"Cappucino",price:120,img:"img/cappucino.jpg"},
{name:"Americano",price:120,img:"img/americano.jpg"},
{name:"Espresso",price:120,img:"img/espresso.jpg"},
{name:"Vanilya Latte",price:130,img:"img/sogukkahve.jpg"},
{name:"Karamel latte",price:180,img:"img/karamel.jpg"},
{name:"Karamel Machiato",price:180,img:"img/machiato.jpg"},
{name:"Niğde Gazozu",price:180,img:"img/gazoz.jpg"},
{name:"Cola",price:70,img:"img/cola.jpg"},
{name:"Fanta",price:70,img:"img/fanta.jpg"},
{name:"Meyve suyu",price:45,img:"img/meyve.jpg"},
{name:"1Lt Coca Cola",price:45,img:"img/colalt.jpg"},
{name:"Limonlu soda",price:25,img:"img/soda.jpg"},
{name:"Su",price:20,img:"img/su.jpg"}
];

/* INTRO SONRASI YAZI */
setTimeout(()=>{
document.getElementById("home").classList.remove("hidden");
},2000);

/* RENDER */
function render(id,data){
let box=document.getElementById(id);
box.innerHTML="";
data.forEach(p=>{
box.innerHTML+=`
<div class="product">
<img src="${p.img}">
<h4>${p.name}</h4>
<p>${p.price} TL</p>
<button class="add" onclick="add('${p.name}',${p.price})">Sepete Ekle</button>
</div>
`;
});
}
render("tatli",tatli);
render("icecek",icecek);

/* SAYFA GEÇİŞ */
function show(x){
document.getElementById("home").style.display="none";
document.getElementById("tatli").classList.add("hidden");
document.getElementById("icecek").classList.add("hidden");

document.getElementById(x).classList.remove("hidden");
document.getElementById(x).style.display="grid";
}

/* SEPET */
function add(n,p){
cart.push({n,p});
update();
}

function update(){
let box=document.getElementById("cartItems");
box.innerHTML="";
cart.forEach(c=>{
box.innerHTML+=`${c.n} - ${c.p} TL<br>`;
});
}

/* CART */
function toggleCart(){
let c=document.getElementById("cartBox");
c.style.display = c.style.display==="block"?"none":"block";
}

/* WHATSAPP */
function send(){
let msg="🍰 Sipariş Listesi:\n\n";
cart.forEach(c=>{
msg+=`${c.n} - ${c.p} TL\n`;
});

let phone="905465804713";
window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(msg));
}