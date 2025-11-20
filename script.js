let q = document.querySelector(".question");
let pic = document.querySelector(".pic");
let A = document.querySelector(".A");
let B = document.querySelector(".B");
let D = document.querySelector(".D");
let E = document.querySelector(".E");
let F = document.querySelector(".F");
let G = document.querySelector(".G");

D.style.display = E.style.display = F.style.display = G.style.display = "none";

A.addEventListener("click", function() {
  q.innerHTML = "Go for it on fouth down or Kick a field goal";
  A.style.display = B.style.display = "none";
  D.style.display = E.style.display = "inline-block";
  pic.src = "https://media.cnn.com/api/v1/images/stellar/prod/231006093043-02-chicago-bears-nfl-washington-commanders.jpg?c=original";
});

B.addEventListener("click", function() {
  q.innerHTML = "Deep throw or run the ball";
  A.style.display = B.style.display = "none";
  F.style.display = G.style.display = "inline-block";
  pic.src = "https://yeti-webmedia.imgix.net/m/7e59b5ead1d021eb/original/240113_PLP_BLG_3-1_Paragraph_Lifestyle_ChicagoBears_Mobile.png?auto=format,compress&eagerLoad=true";
});


D.addEventListener("click", function() {
  q.innerHTML = "You came back and won the game!";
  pic.src = "https://s.yimg.com/ny/api/res/1.2/FUbNIhjVvRrAPTeQa20MKg--/YXBwaWQ9aGlnaGxhbmRlcjt3PTY0MDtoPTk2MDtjZj13ZWJw/https://media.zenfs.com/en/sb_nation_articles_115/6fa514243061d4472eac84cd7d02c8df";
});

E.addEventListener("click", function() {
  q.innerHTML = "You lost the game...";
  pic.src = "https://www.si.com/.image/c_fill,w_1200,ar_4:3,f_auto,q_auto,g_auto/MTY4MDA2MjMzODQzMDQ5NzQ1/cody-parkey-missed-field-goaljpg.jpg";
});

F.addEventListener("click", function() {
  q.innerHTML = "Touchdown!!!";
  pic.src = "https://www.democratandchronicle.com/gcdn/authoring/authoring-images/2025/01/22/PROC/77863443007-usatsi-11801906.jpg?width=700&height=473&fit=crop&format=pjpg&auto=webp";
});

G.addEventListener("click", function() {
  q.innerHTML = "You get one yard";
  pic.src = "https://www.insidehook.com/wp-content/uploads/2023/09/bears-nfl-e1695304185979.jpg?fit=1200%2C800";
});
