import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';
import Blogs from './components/Blogs';
import { useState } from 'react';
import Todo from './components/Todo';
import Count from './components/Count';
import AutoFocusText from './components/AutoFocusText';
import InputRef from './components/InputRef';
import ParentRF from './components/ParentRF';
import ContextButton from './components/ContextButton';
import ContextTextChnage from './components/ContextTextChnage';

export default function App() {


  return (
    <>
    {/* // <Count/>
    // <InputRef/>
    // <ParentRF/>
  //  <BrowserRouter>
  //  <Routes>
  //   <Route path='/' element={<Layout/>}>
  //       <Route index element={<Home/>}/>
  //       <Route path='blogs' element={<Blogs/>}/>

  //   </Route>
  //  </Routes>
  //  </BrowserRouter> */}
  <ContextButton/>
  <ContextTextChnage/>
  </>
  );
}

