import logo from './logo.svg';
import './App.css';

import Card from './compnents/card/Card';

function App() {
  const items = [
    {
      header: "PATH \nTO POWER",
      subheader: "League of Legends",
      additional: {
        entry: "Free",
        mode: "1V1",
        prize: "$650"
      },
      imageURL: 'images/Character.png',
      background: '#BEF970'
    },
    {
      header: "DUTIFUL \nDEATMATCH",
      subheader: "Playerunknown's \nBattlegrounds",
      additional: {
        entry: "Free",
        mode: "2V2",
        prize: "$50"
      },
      imageURL: 'images/Character(1).png',
      background: '#F5FFE6'
    },
    {
      header: "OPEN FIRE ALL \nSTARS",
      subheader: "Valorant",
      additional: {
        entry: "Free",
        mode: "2V2",
        prize: "$200"
      },
      imageURL: 'images/Character(2).png',
      background: '#46810A'
    },
    {
      header: "CYL \nCSGO",
      subheader: "Counter Strike \nGlobal Offensive",
      additional: {
        entry: "Free",
        mode: "5V5",
        prize: "$30"
      },
      imageURL: 'images/Character(3).png',
      background: '#EAFEC9'
    }
  ]
  return (
    <>
      <div>
        {items.map((item, index) => <Card key={index} {...item} />)}
      </div>
    </>
  );
}

export default App;
