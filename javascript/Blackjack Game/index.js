 let cards = [] 
 let sum = 0
 let hasBlackJack = false
 let isalive = false
 let message = ""
 let messageEl = document.getElementById("message-el") // getElementId can only be used for ID
 let sumEl = document.querySelector("#sum-el") // querySelector uses CSS selectors 
 let cardsEl = document.querySelector("#cards-el")

 let player = {
    Name :"Naitik",
    Chips :145,
    sayHello: function() {
      console.log()
    }
 }


 let playerEl  = document.getElementById("player-el")
 playerEl.textContent = player.Name + ": $" + player.Chips

// Make this function return a random number b/w 1 and 13
 function getRandomCards(){
   let ramdomNumber  = Math.floor(Math.random()*13) + 1;
   if (ramdomNumber ===1) return 11
   else if(ramdomNumber>10) return 10
   return ramdomNumber
 }
 function startGame() {
   isalive = true;
   cards[0] = getRandomCards()
   cards[1] = getRandomCards()
   sum = cards[0] + cards[1]
   renderGame()
 }
 function renderGame() {
    if (sum <= 20 ) {
    message = "Do you want to draw a new card?☺️"
 }
 else if ( sum === 21) {
    message = "Whoo! You've got BlackJack🥳"
    hasBlackJack = true
 }
 else {
    message = "You're out of the game!😭"
    isalive = false
 }
 messageEl.textContent = message
 sumEl.textContent = "Sum:" + sum
 cardsEl.textContent = "Cards: "
 for(let i = 0; i<cards.length ; i++){
   cardsEl.textContent += cards[i] + " "
 }
 }
 
 function newCard() {
   if(isalive === true && hasBlackJack === false ) {
    console.log("Drawing a new card from the deck!")
   let thirdCard = getRandomCards()
   sum += thirdCard
   cards.push(thirdCard);
   renderGame()
   
   }


 }








