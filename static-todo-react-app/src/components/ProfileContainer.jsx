// ○ Create a ProfileContainer functional component.
// ○ Render multiple instances of ProfileCard with different data for each
// profile.

import React from "react";
import ProfileCard from "./ProfileCard";

const ProfileContainer = ({profiles}) => {
    return(
        <div className="profile-container">
            {profiles.map((profile) => <ProfileCard name={profile.name} age={profile.age} bio={profile.bio} {...profile}/>)}
        </div>
    )
}

export default ProfileContainer;