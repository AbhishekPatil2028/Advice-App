
// console.log("https://api.adviceslip.com/advice")   //api console krun bgne got slip



async function getadvice() {

  const response = await fetch('https://api.adviceslip.com/advice')
  const advicedata = await response.json()

  console.log("	https://api.adviceslip.com/advice")

  const advice = advicedata.slip.advice

  document.getElementById('content').innerText = advice
  
}