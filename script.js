let q = document.querySelector(".question");
let pic = document.querySelector(".pic");
let A = document.querySelector(".A");
let B = document.querySelector(".B");
let D = document.querySelector(".D");
let E = document.querySelector(".E");
let F = document.querySelector(".F");
let G = document.querySelector(".G");

D.style.display = E.style.display = F.style.display = G.style.display = "none";
Choose 


A.addEventListener("click", function() {
  q.innerHTML = "Choose D or E";
  A.style.display = B.style.display = "none";
  D.style.display = E.style.display = "inline-block";
  pic.src = "https://media.cnn.com/api/v1/images/stellar/prod/231006093043-02-chicago-bears-nfl-washington-commanders.jpg?c=original";
});

B.addEventListener("click", function() {
  q.innerHTML = "Choose F or G";
  A.style.display = B.style.display = "none";
  F.style.display = G.style.display = "inline-block";
  pic.src = "https://yeti-webmedia.imgix.net/m/7e59b5ead1d021eb/original/240113_PLP_BLG_3-1_Paragraph_Lifestyle_ChicagoBears_Mobile.png?auto=format,compress&eagerLoad=true";
});

// ENDINGS
D.addEventListener("click", function() {
  q.innerHTML = "Ending 1: Great Bears fan moment!";
  pic.src = "https://s.yimg.com/ny/api/res/1.2/FUbNIhjVvRrAPTeQa20MKg--/YXBwaWQ9aGlnaGxhbmRlcjt3PTY0MDtoPTk2MDtjZj13ZWJw/https://media.zenfs.com/en/sb_nation_articles_115/6fa514243061d4472eac84cd7d02c8df";
});

E.addEventListener("click", function() {
  q.innerHTML = "Ending 2: Sideline fun at Soldier Field!";
  pic.src = "https://static01.nyt.com/athletic/uploads/wp/2025/09/25170619/GettyImages-2234844615-scaled.jpg";
});

F.addEventListener("click", function() {
  q.innerHTML = "Ending 3: You join the loud cheering section!";
  pic.src = "https://static.clubs.nfl.com/image/private/t_person_squared_mobile/f_auto/v1725477822/bears/ps0uz1aqbhkekcpebewq.jpg";
});

G.addEventListener("click", function() {
  q.innerHTML = "Ending 4: You appear on the jumbotron!";
  pic.src = "https://www.insidehook.com/wp-content/uploads/2023/09/bears-nfl-e1695304185979.jpg?fit=1200%2C800";
});
