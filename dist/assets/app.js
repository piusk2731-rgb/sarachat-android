const app = document.getElementById("app");
app.innerHTML = `
<div class="shell">
  <header><div></div><button class="search">⌕</button><button>＋</button><button class="trophy">♛</button></header>
  <main>
    <nav class="tabs"><button>Related</button><button class="active">Room</button></nav>
    <div class="banner"><div class="banner-coins">◆ ◆ ◆</div><strong>Coin Seller</strong></div>
    <div class="filters"><button class="hot">★ Hot</button><button>● BD</button><button>☾ Pakistan</button><button>▬ Indonesia⌄</button></div>
    <nav class="categories"><button class="active">All</button><button>Chat</button><button>Sing</button><button>Family</button><button>Friends</button></nav>
    <div class="features"><article>★<b>Ranking</b></article><article>♥<b>CP</b></article></div>
    <div class="rooms">
      ${[
        ["3337333","1500","Hesa","9","gold"],
        ["480000","1196","Salman Khan","10","silver"],
        ["3484762","887","Janda","7","red"],
        ["450000","864","CS Manager","8","gold"]
      ].map((r,i)=>`
        <article class="room ${r[4]}" data-room="${r[2]}">
          <div class="photo"></div><div class="frame"></div>
          <div class="badges"><b class="level">${i+1}</b><b class="id">ID ${r[0]}</b><b class="coins">◆ ${r[1]}</b></div>
          <div class="count">◉ ${r[1]}</div>
          <div class="seat"><b>${r[3]}</b><span>${r[2]}</span></div>
          <button class="heart" aria-label="Like">♡</button>
        </article>`).join("")}
    </div>
  </main>
  <nav class="bottom">
    <button class="active"><span>♛</span>SaraChat</button>
    <button><span>◈</span>Games</button>
    <button><span>▦</span>Moments</button>
    <button><span>▰</span>Messages</button>
    <button><span>●</span>Me</button>
  </nav>
</div>`;

document.querySelectorAll(".heart").forEach(button=>{
  button.addEventListener("click",e=>{e.stopPropagation();button.classList.toggle("liked");button.textContent=button.classList.contains("liked")?"♥":"♡";});
});
document.querySelectorAll(".room").forEach(room=>{
  room.addEventListener("click",()=>{
    const name=room.dataset.room;
    document.body.insertAdjacentHTML("beforeend",`
      <div class="overlay"><section class="room-view">
        <header><button class="close">×</button><b>${name}</b><button>⇧</button></header>
        <div class="seats">${Array.from({length:10},(_,i)=>`<div><span>${i<5?`U${i+1}`:"+ "}</span><small>${i===0?"Host":i<5?"Speaker":"Seat"}</small></div>`).join("")}</div>
        <div class="room-msg">Welcome to ${name}</div>
        <footer><button class="mic">🎙</button><button>🎁 Gift</button><button>▰ Chat</button></footer>
      </section></div>`);
    document.querySelector(".close").addEventListener("click",()=>document.querySelector(".overlay").remove());
  });
});
