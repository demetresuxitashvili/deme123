import { useState } from 'react'

function App() {
  const [ openQuestion, setOpenQuestion ] = useState(null);

  const faqs = [
  {
    question: "რა არის თქვენი მიწოდების პირობები?",
    answer: "მიწოდება ხორციელდება მთელი საქართველოს მასშტაბით 2-3 სამუშაო დღეში."
  },
  {
    question: "როგორ შემიძლია ნივთის უკან დაბრუნება?",
    answer: "ნივთის დაბრუნება შეგიძლიათ შეძენიდან 14 კალენდარული დღის განმავლობაში, თუ მას შენარჩუნებული აქვს სასაქონლო იერსახე."
  },
  {
    question: "რა გადახდის მეთოდები გაქვთ?",
    answer: "ჩვენთან ხელმისაწვდომია როგორც ონლაინ ბარათით გადახდა, ასევე კურიერთან ნაღდი ანგარიშსწორება ან საბანკო გადარიცხვა."
  }
];

  function handleClick(index){
    if(openQuestion == index){
      setOpenQuestion(null)
    } else {
      setOpenQuestion(index)
    };
  };

  return (
    <div>
      <h1>FAQ</h1>
      {faqs.map((faq, index) => (
        <div key={index}>
          <h2 onClick={() => handleClick(index)}>{faq.question}</h2>

          {openQuestion === index && (
            <h3>{faq.answer}</h3>
          ) }
        </div>
      ))}
    </div>
  )


}

export default App