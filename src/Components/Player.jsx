import { useState } from "react"


export default function Player({initialName, symbol}){

    const [editing, setEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);
    
    function editeClickButton(){
        setEditing(!editing);

    }
    function playerNameClickHandle(event){
        setPlayerName(event.target.value);
    }
    let newPlayerName = (<span className="player-name">{playerName}</span>);
    if(editing){
        newPlayerName = (<input type="text" required value={playerName} onChange={ playerNameClickHandle} />)
    }
   
    return <>
    
          <li>
            <span className="player">
                {newPlayerName}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={()=> editeClickButton()}>{editing ? "Save": "Edit"}</button>
          </li>
    </>
    
} 