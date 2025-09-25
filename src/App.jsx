import Login,{Profile,Setting, UserKey} from './Usercomponent';

function App() {
  return(
    <div>
      <h1>First Component</h1>
      <Color/>
      <Login/>
      <Profile/>
      <Setting/>
      <h1>{UserKey}</h1>
    </div>
  )
}


function Color(){
  return(
    <h1>red</h1>
  )
}

export default App;