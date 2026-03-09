import React, { Component } from 'react';
import './App.css';
import rockyImg from './Rocky.jpg';


class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      myCat: {
        fullName: "Rocky",
        age: "9 mois",
        couleur: "Blanc",
        bio: "Rocky is my cat. He is very kind, he gives me a feeling of comfort and calm, and he sleeps a lot. ",
        imgSrc: rockyImg
      },
      montre: false,
      secondes: 0
    };
  }

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState(prev => ({ secondes: prev.secondes + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timerID);
  }

  toggleMontre = () => {
    this.setState(prev => ({ montre: !prev.montre }));
  };

  render() {
    const { myCat, montre, secondes } = this.state;

    return (
      <div className="App">

        <h1 className="title">  Rocky</h1>
       

        <button className="btn" onClick={this.toggleMontre}>
          {montre ? ' Cacher le profil' : '👁 Afficher le profil'}
        </button>

        {montre && (
          <div className="card">
            <img src={myCat.imgSrc} alt="Rocky" className="cat-img" />
            <h2>{myCat.fullName}</h2>
            <div className="infos">
              <span> <strong>{myCat.age}</strong></span>
              <span> <strong>{myCat.couleur}</strong></span>
            </div>
            <p className="bio">{myCat.bio}</p>
          </div>
        )}

      </div>
    );
  }
}

export default App;