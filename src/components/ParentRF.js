import React, { Component } from 'react'
import ChildRef from './ChildRef';

 class ParentRF extends Component {
    constructor(props) {
      super(props)
    
      this.inputRef=React.createRef();
    }

    clickHandler=()=>{
       this.inputRef.current.focus();
    }
    
  render() {
    return (
      <div>
        <ChildRef ref={this.inputRef}/>
        <button onClick={this.clickHandler}>Focus Input</button>
      </div>
    )
  }
}

export default ParentRF
