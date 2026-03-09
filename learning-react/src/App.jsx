import Profile from "./components/Profile"
import ShopingList from "./components/ShopingList"
import MyButton from "./components/MyButton"
import MyButtonUseState from "./components/MyButtonUseState"
import Board from "./components/Board"
import Profile1 from "./components/Profile1"
import PackingList from "./components/PackingList"
import List from "./components/People"
import Clock from "./components/Clock"


export default function App(){
  return(
     <>
  
    <Profile/>
    <ShopingList/>
    <MyButton/>
    <div className="w-90 h-60 shadow-2xl ml-20 mt-20 rounded-2xl">
      <h1 className="font-bold p-5">
        Counters that update separetely</h1>
    <MyButtonUseState/><br/>
    <MyButtonUseState/>
    </div>
    <Board/>
    <Profile1/>
    <PackingList/>
    <div className="mt-20">
    <List/>
    </div>
    
  
    </>
  )
}