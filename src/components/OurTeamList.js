import React from "react";
import profileImg from "../assets/image/profile.png";

const OurTeamList=()=>{
    const team = [
        {
            id:1,
            name:'User 1',
            image:profileImg
        },
        {
            id:2,
            name:'User 2',
            image:profileImg
        },
        {
            id:3,
            name:'User 3',
            image:profileImg
        },
        {
            id:4,
            name:'User 4',
            image:profileImg
        },
        {
            id:5,
            name:'User 5',
            image:profileImg
        },
         {
            id:6,
            name:'User 6',
            image:profileImg
        },
         {
            id:7,
            name:'User 7',
            image:profileImg
        },
         {
            id:8,
            name:'User 8',
            image:profileImg
        },
         {
            id:9,
            name:'User 9',
            image:profileImg
        },
         {
            id:10,
            name:'User 10',
            image:profileImg
        },
         {
            id:11,
            name: 'User 11',
            image:profileImg
        },
         {
            id:12,
            name:'User 12',
            image:profileImg
        }

    ]
    return(<div className="row" style={{background: '#f4f4f4'}}>
            <div className="text-center">
                <h2 style={{marginTop:"20px",marginBottom:"20px"}}>Our Team</h2>
            </div>
            {team.map((item)=> {
                return(
                <div className="col-sm-3">
                <div class="card" style={{margin:"20px"}}>
                    <div className="text-center">
                        <img class="card-img-top" src={item.image} style={{height: '100px',width: '100px'}} alt="Card image cap"/>
                    </div>
                <div class="card-body">
                    <h5 class="card-title text-center">{item.name}</h5>
                </div>
                </div>
            </div>)

            })}
        


        </div>)

}

export default OurTeamList;