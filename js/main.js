// Ana sayfadaki istatistik sayaçları (DOM + setInterval)
function sayacBaslat(kutu) {
  var hedef = kutu.innerHTML * 1;
  var deger = 0;
  kutu.innerHTML = 0;
  var id = setInterval(function () {
    deger++;
    kutu.innerHTML = deger;
    if (deger >= hedef) {
      clearInterval(id);
    }
  }, 1500 / hedef);
}

// Etkinlik kartlarını kategori ve arama metnine göre listeler
function etkinlikleriListele() {
  var kategori = $(".filtre-btn.aktif").val();
  var aranan = $("#aramaKutusu").val().trim().toLowerCase();
  var kartlar = document.getElementsByClassName("etkinlik");
  var bulunan = 0;

  for (var i = 0; i < kartlar.length; i++) {
    var kategoriUygun = kategori == "hepsi" || $(kartlar[i]).attr("class").indexOf(kategori) > -1;
    var aramaUygun = kartlar[i].textContent.toLowerCase().indexOf(aranan) > -1;

    if (kategoriUygun && aramaUygun) {
      $(kartlar[i]).fadeIn();
      bulunan++;
    } else {
      $(kartlar[i]).hide();
    }
  }

  $("#sonucSayisi").text(bulunan + " etkinlik listeleniyor");
  if (bulunan == 0) {
    $("#sonucYok").slideDown();
  } else {
    $("#sonucYok").slideUp();
  }
}

// İletişim formu: hatalı alanı kırmızı çerçeve ve mesajla gösterir
function hataGoster(id, mesaj) {
  $("#" + id).addClass("is-invalid");
  $("#" + id + "Hata").text(mesaj);
}

function dogrula() {
  $(".is-invalid").removeClass("is-invalid");
  $(".hata").text("");
  var hataVar = false;

  var ad = $("#adSoyad").val().trim();
  var eposta = $("#eposta").val().trim();
  var ogrenciNo = $("#ogrenciNo").val();
  var sifre = $("#sifre").val();
  var at = eposta.indexOf("@");

  if (ad == "") {
    hataGoster("adSoyad", "Ad soyad boş bırakılamaz.");
    hataVar = true;
  } else if (ad.length < 5) {
    hataGoster("adSoyad", "Lütfen adınızı ve soyadınızı tam yazın.");
    hataVar = true;
  }

  if (eposta == "") {
    hataGoster("eposta", "E-posta adresi boş bırakılamaz.");
    hataVar = true;
  } else if (at < 1 || eposta.lastIndexOf(".") < at + 2 || eposta.lastIndexOf(".") == eposta.length - 1) {
    hataGoster("eposta", "Geçerli bir e-posta adresi girin (ör. ad@ogr.klu.edu.tr).");
    hataVar = true;
  }

  if (ogrenciNo.length != 10) {
    hataGoster("ogrenciNo", "Öğrenci numarası 10 haneli olmalıdır.");
    hataVar = true;
  }

  if ($("#bolum").val() == "") {
    hataGoster("bolum", "Lütfen bölümünüzü seçin.");
    hataVar = true;
  }

  if (document.querySelector("input[name='sinif']:checked") == null) {
    hataGoster("sinif", "Sınıfınızı işaretleyin.");
    hataVar = true;
  }

  if (document.querySelector("input[name='ilgi']:checked") == null) {
    hataGoster("ilgi", "En az bir ilgi alanı seçin.");
    hataVar = true;
  }

  if (sifre.length < 8) {
    hataGoster("sifre", "Şifre en az 8 karakter olmalıdır.");
    hataVar = true;
  }

  if ($("#sifreTekrar").val() != sifre || sifre == "") {
    hataGoster("sifreTekrar", "Şifreler birbiriyle aynı değil.");
    hataVar = true;
  }

  if ($("#mesaj").val().trim().length < 10) {
    hataGoster("mesaj", "Mesajınız en az 10 karakter olmalıdır.");
    hataVar = true;
  }

  if (!document.getElementById("kvkk").checked) {
    hataGoster("kvkk", "Devam etmek için aydınlatma metnini onaylayın.");
    hataVar = true;
  }

  if (hataVar) {
    $("#formSonuc").html('<div class="alert alert-danger">Form gönderilemedi. Lütfen kırmızı ile işaretlenen alanları düzeltin.</div>').hide().fadeIn();
  } else {
    $("#formSonuc").html('<div class="alert alert-success">Teşekkürler ' + ad + '! Başvurun alındı, en kısa sürede ' + eposta + ' adresine dönüş yapacağız.</div>').hide().fadeIn();
  }
}

// Yönetim paneli yardımcıları
function panelMesaj(tur, metin) {
  $("#panelMesaj").html('<div class="alert alert-' + tur + '">' + metin + '</div>').hide().fadeIn();

  // Başarılı işlemler Genel Bakış'taki "Son işlemler" listesine saatiyle eklenir
  if (tur != "danger") {
    $("#islemGecmisi").prepend('<li class="list-group-item"><span class="kart-not">' + Date().slice(16, 21) + '</span> ' + metin + '</li>');
    if ($("#islemGecmisi li").length > 6) {
      $("#islemGecmisi li:last-child").remove();
    }
  }
}

function tarihYaz(tarih) {
  var parca = tarih.split("-");
  return parca[2] + "." + parca[1] + "." + parca[0];
}

function tarihOku(tarih) {
  var parca = tarih.split(".");
  return parca[2] + "-" + parca[1] + "-" + parca[0];
}

function sayilariGuncelle() {
  $("#toplamUye").text($("#uyeTablo tbody tr").length);
  $("#yaklasanEtkinlik").text($("#etkinlikTablo .badge-success").length);
  $("#aktifGorev").text($("#gorevTablo .badge-warning").length);
  $("#yayindakiDuyuru").text($("#duyuruTablo .badge-success").length);
  $("#menuGorev").text($("#gorevTablo .badge-warning").length);

  var toplam = $("#gorevTablo tbody tr").length;
  var biten = $("#gorevTablo .badge-success").length;
  $("#gorevIlerleme").css("width", (toplam > 0 ? biten * 100 / toplam : 0) + "%");
  $("#ilerlemeYazi").text(biten + " / " + toplam + " görev tamamlandı");
}

// Yönetici girişi: bilgiler doğruysa form yonetim.html sayfasına gider
function girisKontrol() {
  var eposta = $("#girisEposta").val().trim();
  var sifre = $("#girisSifre").val();

  if (eposta == "" || sifre == "") {
    $("#girisSonuc").html('<div class="alert alert-danger">E-posta ve şifre boş bırakılamaz.</div>').hide().fadeIn();
    return false;
  }
  if (eposta != "yonetim@kulupsenkron.org" || sifre != "Senkron2026") {
    $("#girisSonuc").html('<div class="alert alert-danger">E-posta veya şifre hatalı. Panel yalnızca yetkili kulüp yöneticilerine açıktır.</div>').hide().fadeIn();
    return false;
  }
  return true;
}

// Paneldeki her formun alanları, tablodaki sütun sırasıyla aynıdır
var formAlanlari = {
  gorev: ["gorevBaslik", "gorevSorumlu", "gorevTarih", "gorevOncelik"],
  etkinlik: ["etkinlikAd", "etkinlikKategori", "etkinlikTarih", "etkinlikYer"],
  uye: ["uyeAd", "uyeRol", "uyeBolum"],
  duyuru: ["duyuruBaslik", "duyuruKategori", "duyuruTarih", "duyuruMetin"]
};
var ilkDurum = { gorev: "Devam ediyor", etkinlik: "Taslak", duyuru: "Yayında" };
var duzenlenen = {};

function formuTemizle(tur) {
  duzenlenen[tur] = null;
  $("#" + tur + "Form input, #" + tur + "Form textarea").val("");
  $("#" + tur + "Kaydet").text("Ekle");
}

// Ekle butonu yeni satır ekler, düzenleme modundaysa seçili satırı günceller
function kaydet(tur) {
  var alanlar = formAlanlari[tur];
  var degerler = [];

  for (var i = 0; i < alanlar.length; i++) {
    var deger = $("#" + alanlar[i]).val().trim();
    if (deger == "") {
      panelMesaj("danger", "Kaydetmek için formdaki tüm alanları doldurun.");
      return;
    }
    if (alanlar[i].indexOf("Tarih") > -1) {
      deger = tarihYaz(deger);
    }
    degerler.push(deger);
  }

  var satir = duzenlenen[tur];
  if (satir) {
    var hucreler = satir.getElementsByTagName("td");
    for (var j = 0; j < degerler.length; j++) {
      hucreler[j].textContent = degerler[j];
    }
    panelMesaj("info", "\"" + degerler[0] + "\" kaydı güncellendi.");
  } else {
    var yeni = "<tr><td>" + degerler.join("</td><td>") + "</td>";
    if (ilkDurum[tur]) {
      var renk = ilkDurum[tur] == "Devam ediyor" ? "warning" : ilkDurum[tur] == "Taslak" ? "secondary" : "success";
      yeni += '<td><span class="badge badge-' + renk + '">' + ilkDurum[tur] + '</span> <button type="button" class="btn btn-sm btn-link durum">Değiştir</button></td>';
    }
    yeni += '<td><button type="button" class="btn btn-sm btn-outline-primary duzenle">Düzenle</button> <button type="button" class="btn btn-sm btn-outline-danger sil">Sil</button></td></tr>';
    $("#" + tur + "Tablo tbody").append(yeni);
    if (tur == "uye") {
      $("#gorevSorumlu").append("<option>" + degerler[0] + "</option>");
    }
    panelMesaj("success", "\"" + degerler[0] + "\" kaydı eklendi.");
  }

  formuTemizle(tur);
  sayilariGuncelle();
}

$(function () {
  // Koyu tema varsayılan; buton açık temaya geçirir
  var acik = false;
  $("#temaBtn").click(function () {
    acik = !acik;
    $("body").toggleClass("acik");
    $(this).text(acik ? "🌙" : "☀️");
    $(this).attr("title", acik ? "Koyu temaya geç" : "Açık temaya geç");
  });

  // Ana sayfa giriş animasyonu ve sayaçlar
  $(".hero-icerik").css("left", "-40px").animate({ left: "0px" }, 900);

  var sayilar = document.getElementsByClassName("sayi");
  for (var i = 0; i < sayilar.length; i++) {
    sayacBaslat(sayilar[i]);
  }

  // Kapatılabilir uyarı kutuları
  $(".kapat").click(function () {
    $(this).parent().fadeOut("slow");
  });

  // Sık sorulan sorular
  $(".sss h5").click(function () {
    $(this.nextSibling).slideToggle();
    $(this).toggleClass("acilmis");
  });

  // Etkinlik filtreleme ve anlık arama
  $(".filtre-btn").click(function () {
    $(".filtre-btn").removeClass("aktif");
    $(this).addClass("aktif");
    etkinlikleriListele();
  });

  $("#aramaKutusu").keyup(etkinlikleriListele);

  // Etkinlik detay penceresi kartın bilgileriyle doldurulur
  $(".detay-btn").click(function () {
    var kart = this.parentNode;
    $("#modalBaslik").text(kart.querySelector(".card-title").textContent);
    $("#modalBilgi").text(kart.querySelector(".etkinlik-bilgi").textContent);
    $("#modalMetin").text(kart.querySelector(".card-text").textContent);
    $("#modalResim").attr("src", kart.parentNode.querySelector("img").src);
  });

  // Etkinliğe katıl: katılımcı sayısını bir artırır
  $(".katil-btn").click(function () {
    var rozet = this.lastChild;
    rozet.innerHTML = rozet.innerHTML * 1 + 1;
    this.firstChild.textContent = "Katılıyorsun ✓ ";
    $(this).attr("disabled", true);
  });

  // Düzenle: satırdaki bilgiler forma taşınır, buton "Güncelle" olur
  $(".panel-kutu").on("click", ".duzenle", function () {
    var satir = this.parentNode.parentNode;
    var tur = $(satir).parent().parent().attr("id").replace("Tablo", "");
    var alanlar = formAlanlari[tur];
    var hucreler = satir.getElementsByTagName("td");

    for (var i = 0; i < alanlar.length; i++) {
      var deger = hucreler[i].textContent;
      if (alanlar[i].indexOf("Tarih") > -1) {
        deger = tarihOku(deger);
      }
      $("#" + alanlar[i]).val(deger);
    }
    duzenlenen[tur] = satir;
    $("#" + tur + "Kaydet").text("Güncelle");
    panelMesaj("info", "\"" + hucreler[0].textContent + "\" düzenleniyor. Değişiklikleri yapıp Güncelle'ye basın.");
  });

  // Durum güncelleme: Devam ediyor / Tamamlandı, Taslak / Yayında
  $(".panel-kutu").on("click", ".durum", function () {
    var rozet = this.parentNode.firstChild;
    if (rozet.innerHTML == "Devam ediyor") {
      rozet.innerHTML = "Tamamlandı";
      rozet.setAttribute("class", "badge badge-success");
    } else if (rozet.innerHTML == "Tamamlandı") {
      rozet.innerHTML = "Devam ediyor";
      rozet.setAttribute("class", "badge badge-warning");
    } else if (rozet.innerHTML == "Taslak") {
      rozet.innerHTML = "Yayında";
      rozet.setAttribute("class", "badge badge-success");
    } else {
      rozet.innerHTML = "Taslak";
      rozet.setAttribute("class", "badge badge-secondary");
    }
    sayilariGuncelle();
    panelMesaj("info", "Kayıt durumu \"" + rozet.innerHTML + "\" olarak güncellendi.");
  });

  // Paneldeki tablolarda anlık arama
  $(".tablo-ara").keyup(function () {
    var tur = $(this).attr("id").replace("Ara", "");
    var aranan = $(this).val().trim().toLowerCase();
    var satirlar = document.getElementById(tur + "Tablo").getElementsByTagName("tr");
    for (var i = 1; i < satirlar.length; i++) {
      if (satirlar[i].textContent.toLowerCase().indexOf(aranan) > -1) {
        $(satirlar[i]).show();
      } else {
        $(satirlar[i]).hide();
      }
    }
  });

  // Kayıt silme
  $(".panel-kutu").on("click", ".sil", function () {
    var satir = this.parentNode.parentNode;
    var tur = $(satir).parent().parent().attr("id").replace("Tablo", "");
    if (confirm("Bu kayıt silinsin mi?")) {
      if (duzenlenen[tur] == satir) {
        formuTemizle(tur);
      }
      $(satir).remove();
      sayilariGuncelle();
      panelMesaj("warning", "Kayıt silindi.");
    }
  });

  sayilariGuncelle();
});
