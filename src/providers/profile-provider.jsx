import React, { useState } from 'react';
import { ProfileContext } from './profile-context';

const ProfileProvider = ({children}) => {
    const [isEditing, setIsEditing] = useState(false);
    return (
        <ProfileContext.Provider value={{isEditing, setIsEditing}}>{children}</ProfileContext.Provider>
    );
};

export default ProfileProvider;