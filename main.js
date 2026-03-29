let qestCount = document.querySelector(".qest-count span");
let spansContainer = document.querySelector(".bullets .spans ");
let answersContainer = document.querySelector(".quiz .answers");
let h2 = document.querySelector(".quiz .title");
let btnSave = document.querySelector(".save");
let bulletsDiv = document.querySelector(".bullets");
let resultsDiv = document.querySelector(".results");
let minSpan = document.querySelector(".mins");
let secSpan = document.querySelector(".sec");

let qIndex = 0;
let resultsRightAns = 0;
let intervalConunter;

function questsReq() {
  let req = new XMLHttpRequest();

  req.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      const resObj = JSON.parse(this.responseText);

      createBullets(resObj.length);
      addQuestions(resObj[qIndex]);
      countDown(120, resObj.length);

      btnSave.onclick = () => {
        let rightAnswer = resObj[qIndex].right_answer;
        checkAns(rightAnswer);

        qIndex++;

        if (qIndex < resObj.length) {
          h2.innerHTML = "";
          answersContainer.innerHTML = "";

          addQuestions(resObj[qIndex]);
          bulletsChange(qIndex);

          clearInterval(intervalConunter);
          countDown(120, resObj.length);
        } else {
          finalResults(resObj.length);
        }
      };
    }
  };

  req.open("GET", "dummy-data.json", true);
  req.send();
}

questsReq();

function createBullets(bulletsNum) {
  qestCount.innerHTML = bulletsNum;

  for (let i = 0; i < bulletsNum; i++) {
    let bulletSpan = document.createElement("span");
    if (i === 0) bulletSpan.className = "checked";
    spansContainer.appendChild(bulletSpan);
  }
}

function addQuestions(quesObj) {
  let h2Txt = document.createTextNode(quesObj.title);
  h2.appendChild(h2Txt);

  for (let i = 1; i <= 4; i++) {
    let ansDiv = document.createElement("div");
    ansDiv.className = "answer";

    let radioInput = document.createElement("input");
    radioInput.type = "radio";
    radioInput.name = "answers";
    radioInput.id = `ans-${i}`;
    radioInput.dataset.answer = quesObj[`answer_${i}`];

    let label = document.createElement("label");
    label.htmlFor = `ans-${i}`;
    label.innerText = quesObj[`answer_${i}`];

    ansDiv.appendChild(radioInput);
    ansDiv.appendChild(label);
    answersContainer.appendChild(ansDiv);
  }
}

function checkAns(rAns) {
  let answers = document.getElementsByName("answers");
  let selected;

  for (let i = 0; i < answers.length; i++) {
    if (answers[i].checked) {
      selected = answers[i].dataset.answer;
    }
  }

  if (selected === rAns) {
    resultsRightAns++;
  }
}

function bulletsChange(currIndex) {
  let bullets = Array.from(document.querySelectorAll(".bullets .spans span"));

  bullets.forEach((span, index) => {
    span.classList.toggle("checked", index === currIndex);
  });
}

function finalResults(count) {
  h2.remove();
  answersContainer.remove();
  btnSave.remove();
  bulletsDiv.remove();

  let resultSpan;

  if (resultsRightAns === count) {
    resultSpan = `<span class="perfect">Perfect</span>, You Answered ${resultsRightAns} From ${count}`;
  } else if (resultsRightAns > count / 2) {
    resultSpan = `<span class="good">Good</span>, You Answered ${resultsRightAns} From ${count}`;
  } else {
    resultSpan = `<span class="bad">Bad</span>, You Answered ${resultsRightAns} From ${count}`;
  }

  resultsDiv.style.display = "block";
  resultsDiv.innerHTML = resultSpan;
}

function countDown(duration, count) {
  if (qIndex >= count) return;

  intervalConunter = setInterval(() => {
    let minutes = parseInt(duration / 60);
    let sec = parseInt(duration % 60);

    minSpan.innerHTML = minutes < 10 ? `0${minutes}` : minutes;
    secSpan.innerHTML = sec < 10 ? `0${sec}` : sec;

    if (--duration < 0) {
      clearInterval(intervalConunter);
      btnSave.click();
    }
  }, 1000);
}
