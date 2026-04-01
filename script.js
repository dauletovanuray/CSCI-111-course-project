var isDarkMode = false;
  var quizAnswers = {};
  var totalScore = 0;
  var questionNames = ["q1", "q2", "q3", "q4", "q5"];
  var discountTiers = {
    low:  { max: 7,  label: "5%",  message: "Take the quiz again anytime — your discount grows as your plans become clearer!" },
    mid:  { max: 12, label: "10%", message: "You're off to a great start! Book a free consultation to explore your vision." },
    high: { max: 20, label: "15%", message: "You clearly have a vision — let's bring it to life together!" }
  };

  function submitQuiz() {
    totalScore = 0;
    var allAnswered = true;

    for (var i = 0; i < questionNames.length; i++) {
      var selected = document.querySelector('input[name="' + questionNames[i] + '"]:checked'); 
      if (selected === null) {
        allAnswered = false;
        break; 
      }
      quizAnswers[questionNames[i]] = parseInt(selected.value);
      totalScore += quizAnswers[questionNames[i]];
    }

    if (!allAnswered) {
      alert("Please answer all questions before submitting!");
      return;
    }

    var discount = "";
    var message = "";
    var scoreBracket = totalScore <= discountTiers.low.max ? "low"
                     : totalScore <= discountTiers.mid.max ? "mid"
                     : "high";

    switch (scoreBracket) {
      case "low":
        discount = discountTiers.low.label;
        message  = discountTiers.low.message;
        break;
      case "mid":
        discount = discountTiers.mid.label;
        message  = discountTiers.mid.message;
        break;
      case "high":
        discount = discountTiers.high.label;
        message  = discountTiers.high.message;
        break;
      default:
        discount = "0%";
        message  = "Something went wrong, please try again.";
    }

    document.getElementById("resultTitle").innerHTML    = "You earned a " + discount + " discount!";
    document.getElementById("resultDiscount").innerHTML = "Your score: <b>" + totalScore + " / 20</b>";
    document.getElementById("resultMessage").innerHTML  = message;

    var resultBox = document.getElementById("quizResult");
    resultBox.style.display = "block";
    resultBox.scrollIntoView({ behavior: "smooth" });
  }

  function switchMode() {
    isDarkMode = !isDarkMode;


    var btnSidebar = document.getElementById("modeBtn");
    var btnMobile  = document.getElementById("modeMobile");
    var sidebar    = document.getElementById("mySidebar");

    var allH1s = document.getElementsByTagName("h1");

    var teamInfos     = document.getElementsByClassName("team-info");
    var priceLists    = document.getElementsByClassName("price-list");
    var quizQuestions = document.getElementsByClassName("quiz-question");

    var navLinks = document.querySelectorAll(".sidebar-nav .nav");

    if (isDarkMode) {
      document.body.classList.add("dark");
      sidebar.classList.add("dark-sidebar");

      var i = 0;
      while (i < teamInfos.length) {
        teamInfos[i].classList.add("dark");
        i++;
      }

      for (var j = 0; j < priceLists.length; j++) {
        priceLists[j].classList.add("dark");
      }

      for (var k = 0; k < quizQuestions.length; k++) {
        if (!quizQuestions[k].classList.contains("quiz-question")) break;
        quizQuestions[k].classList.add("dark");
      }

      for (var n = 0; n < navLinks.length; n++) {
        navLinks[n].style.color = "beige";
      }

      for (var m = 0; m < allH1s.length; m++) {
        if (allH1s[m].classList.contains("section-title")) {
          allH1s[m].style.color = "mediumpurple";
        }
      }

      btnSidebar.innerHTML = "Light Mode";
      btnMobile.innerHTML  = "&#9788;";
      document.querySelector(".slogan strong").style.color = "darkorchid";

    } else {
      document.body.classList.remove("dark");
      sidebar.classList.remove("dark-sidebar");

      var i = 0;
      while (i < teamInfos.length) {
        teamInfos[i].classList.remove("dark");
        i++;
      }

      for (var j = 0; j < priceLists.length; j++) {
        priceLists[j].classList.remove("dark");
      }

      for (var k = 0; k < quizQuestions.length; k++) {
        if (!quizQuestions[k].classList.contains("quiz-question")) break;
        quizQuestions[k].classList.remove("dark");
      }

      for (var n = 0; n < navLinks.length; n++) {
        navLinks[n].style.color = "";
      }

      for (var m = 0; m < allH1s.length; m++) {
        if (allH1s[m].classList.contains("section-title")) {
          allH1s[m].style.color = "blueviolet";
        }
      }

      btnSidebar.innerHTML = "Dark Mode";
      btnMobile.innerHTML  = "&#9789;";
      document.querySelector(".slogan strong").style.color = "indigo";
    }
  }
  
  document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
      document.getElementById("modal01").style.display = "none";
    }
  });