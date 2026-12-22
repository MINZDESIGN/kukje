// fetch("headers.html")
//     .then(res => res.text())
//     .then(data => {
//         document.getElementById("header").innerHTML = data;
//     });

//     //var = 변수를 만드는 용어 / js 자체에서 변수를 만드는 용어
//     // const html에서 갖고온거, css에서 존재하는 쿼리를 가져오는 용어


//     // queryselector 하나의 html 이름을 가진 값을 가져올 때 사용
//     // queryselector html  하나의 이름으로 여러개가 있는 놈 가져올때 사용
//     const header = document.querySelector("header") //header를 가져온다
//     //여는방법
//     header.addEventListener("mouseover",function() {
//         header.classList.add("open");
//     });
//     //닫는방법
//     header.addEventListener("mouseleave", () => {
//         header.classList.remove("open");
//     });


//forEach문 qurryselectorAll을 사용할 때 많이 쓴다.
// 똑같은 이름을 가진 영역에 하나를 찾아갈때 쓴다
// forEach(() => {
    
//})



// fetch("header.html")
//     .then(res => res.text())
//     .then(data => {
//         document.getElementById("header").innerHTML = data;

//         //  동작시작부분
//         const barWrap = document.querySelector(".bar_wrap")
//         const fullMenu = document.querySelector(".full_menu")
//         const xBtn = document.querySelector(".x_btn")
//         const menuTitle = document.querySelectorAll(".full_menu_title");
//         const subMenu = document.querySelectorAll(".full_subMenu");

//         // 햄버거 클릭 시
//         barWrap.addEventListener("click", () => {
//             fullMenu.classList.add("active");
//         });
//         xBtn.addEventListener("click", () => {
//             fullMenu.classList.remove("active");
//         });

//         //아코디언 메뉴 menu 이름 index document
//         menuTitle.forEach((menu, index) => {
//             menu.addEventListener("click", () => {
//                 const isOpen = subMenu[index].classList.contains("active");
//                 // 모두 닫기
//                 menuTitle.forEach(title => {
//                     title.classList.remove("active");
//                 });
//                 subMenu.forEach(menu => {
//                     menu.classList.remove("active");
//                 });
        
//                 // 클릭한 메뉴만 열기
//                 if(!isOpen) {
//                     menu.classList.add("acive");
//                     subMenu[index].classList.add("active");
//                 }
//             });
//         });

//         // Esc 키로 닫기
//         document.addEventListener("keydown", (e) => {
//             if(e.key === "Escape") {
//                 fullMenu.classList.remove("active");
//             }
//         });

//     });
