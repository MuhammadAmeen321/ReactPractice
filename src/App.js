
import './App.css';
import React from 'react';
// import Newcomponent from './components/Newcomponent';
import Counter from './Counter';


class App extends React.Component{

styles={
  fontStyle: 'bold',
  color: 'teal'
};

  render(){
    return (
      <div className='App'>
        {/* <h1 style={this.styles}> Welcome</h1>
        <Newcomponent/> */}
        <Counter/>
      </div>
    )
  }
}
export default App;


