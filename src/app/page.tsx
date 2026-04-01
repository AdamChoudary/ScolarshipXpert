import React from "react";
import Main from "./main/Main";
import Mid from "./mid/Mid";
import Last from "./last/Last";
// import Loading from "./components/Loading";


export default function Home() {
  return (
    <div>
      {/* <Loading /> */}
     <div> 
        <Main />
     </div>
     <div>
     <Mid />
     </div>
     <div>
     <Last/>
     </div>
     </div>
  );
}
