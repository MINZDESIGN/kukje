fetch("header.html")
    .then(res => res.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;

        //  동작시작부분
        const barWrap = document.querySelector(".bar_wrap")
        const fullMenu = document.querySelector(".full_menu")
        const xBtn = document.querySelector(".x_btn")
        const menuTitle = document.querySelectorAll(".full_menu_title");
        const subMenu = document.querySelectorAll(".full_subMenu");

        // 햄버거 클릭 시
        barWrap.addEventListener("click", () => {
            fullMenu.classList.add("active");
        });
        xBtn.addEventListener("click", () => {
            fullMenu.classList.remove("active");
        });

        //아코디언 메뉴 menu 이름 index document
        menuTitle.forEach((menu, index) => {
            menu.addEventListener("click", () => {
                const isOpen = subMenu[index].classList.contains("active");
                // 모두 닫기
                menuTitle.forEach(title => {
                    title.classList.remove("active");
                });
                subMenu.forEach(menu => {
                    menu.classList.remove("active");
                });
        
                // 클릭한 메뉴만 열기
                if(!isOpen) {
                    menu.classList.add("acive");
                    subMenu[index].classList.add("active");
                }
            });
        });

        // Esc 키로 닫기
        document.addEventListener("keydown", (e) => {
            if(e.key === "Escape") {
                fullMenu.classList.remove("active");
            }
        });

    });