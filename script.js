 let player1 = "";
    let player2 = "";

    // Player 1 buttons
    document.querySelectorAll(".p1").forEach(btn => {
      btn.addEventListener("click", () => {
        player1 = btn.dataset.choice;
        document.getElementById("p1Choice").innerText = "Choice:Choosed ";
      });
    });

    // Player 2 buttons
    document.querySelectorAll(".p2").forEach(btn => {
      btn.addEventListener("click", () => {
        player2 = btn.dataset.choice;
        document.getElementById("p2Choice").innerText = "Choice: Chossed" ;
      });
    });

    // Play button
    document.getElementById("playBtn").addEventListener("click", () => {
      if (!player1 || !player2) {
        document.getElementById("result").innerText = "Result: Both players must choose!";
        return;
      }

      if (player1 === player2) {
        document.getElementById("result").innerText = "Result: It's a Draw! Both Player Choice are same";
      } else if (
        (player1 === "Stone" && player2 === "Scissor") ||
        (player1 === "Paper" && player2 === "Stone") ||
        (player1 === "Scissor" && player2 === "Paper")
      ) {
        document.getElementById("result").innerText = "Result: Player 1 Wins";
        document.getElementById("p1Choice").innerText = "Choice of Player 1: " + player1;
        document.getElementById("p2Choice").innerText = "Choice of Player 2: " + player2;
      } else {
        document.getElementById("result").innerText = "Result: Player 2 Wins";
          document.getElementById("p1Choice").innerText = "Choice of Player 1: " + player1;
        document.getElementById("p2Choice").innerText = "Choice of Player 2: " + player2;
      }
    });