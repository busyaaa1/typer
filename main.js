        const inputText = `живут грызуны по лесам и полям что они едят эти зверьки грызут зерна и кору деревьев зайцы обгладывают яблони в саду грызуны портят посевы солнце только что встало небо ясное все вокруг блестит как хорошо на свежем воздухе слышишь пение жаворонка звонкий голосок слышен в ясной вышине в сырых местах живут неядовитые змейки у них два желтых пятна на затылке ужи любят воду и хорошо плавают кормятся ужи лягушками и рыбами вы видели ужа не бойтесь его белка бойко лазит по деревьям какая она ловкая на ушах у белки кисточки хвост длинный и пушистый зачем он ей белка прикрывается хвостом от холода он служит ей рулем при прыжках когда ты был в цирке вспомни яркие афиши и флажки вот жонглер ловит на лету тарелки фокусник превратил шляпу в букет цветов а вот клоун он смешит людей у него в куртке петух как интересно в цирке вот ночная хищная птица голова у нее круглая клюв крючком когти острые узнали ее это сова она живет в лесах или на чердаках домов ночью птица ловит мышей черепахи живут на земле и в воде они откладывают яйца прямо на камни черепахи не высиживают их яйца лопаются сами появляются маленькие черепашата а какого размера эти пресмыкающиеся черепахи бывают маленькие и очень большие`;
        const container = document.getElementById("text");

        let index = 0;
        let startTime = null;

        // Отображаем текст по буквам
        inputText.split("").forEach(char => {
            const span = document.createElement("span");
            span.textContent = char;
            span.classList.add("default");
            container.appendChild(span);
        });

        const spans = container.querySelectorAll("span");

        document.addEventListener("keydown", e => {
            if (!startTime) startTime = Date.now();

            if (e.key === "Backspace") {
                if (index > 0) {
                    index--;
                    spans[index].className = "default";
                }
                return;
            }

            if (index >= spans.length) return;

            if (e.key === spans[index].textContent) {
                spans[index].className = "correct";
            } else {
                spans[index].className = "wrong";
            }

            index++;

            // Когда весь текст набран
            if (index === spans.length) {
                const endTime = Date.now();
                const timeMinutes = (endTime - startTime) / 60000;
                const wordCount = inputText.split(" ").length;
                const wpm = Math.round(wordCount / timeMinutes);
                alert(`Done! Your WPM: ${wpm}`);
            }
        });

        document.querySelector(".theme").addEventListener("click", () => {
          document.body.classList.toggle("dark");
        });