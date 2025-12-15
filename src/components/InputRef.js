import React, { Component } from 'react'
import AutoFocusText from './AutoFocusText';

 class InputRef extends Component {
    constructor(props) {
      super(props)
    
      this.componentRef=React.createRef();
    }
    clcikHandler=()=>{
        this.componentRef.current.focusInputRef();
    }
  render() {
    return (
      <div>
        <AutoFocusText  ref={this.componentRef} />
        <button onClick={this.clcikHandler}>Focus ref</button>
      </div>
    )
  }
}

export default InputRef
