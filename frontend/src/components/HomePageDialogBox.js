import React from 'react';
import { NavLink } from 'react-router-dom';
import classes from "../css/HomePageDialogBoxStyles.module.css";

function DialogBox({ isOpen, onClose }) {
  	
	if (!isOpen) return null;

	const handleOverlayClick = (e) => {
		if (e.target === e.currentTarget) {
			onClose();
		}
	}

	return (

		<div className = {classes.dialogBox} onClick = {handleOverlayClick}>
			<div className = {classes.dialogBoxContent}>
				<div className = {classes.list}>
					<NavLink
						to="/goalorienteduserregister" 
						className={({ isActive }) =>
							isActive ? classes.active : undefined
						}
					>
            			I am looking to achieve my fitness goals
          			</NavLink>
					<br/>
					<br/>
					<NavLink 
						to="/supportroleuserregister" 
						className={({ isActive }) =>
							isActive ? classes.active : undefined
						}
					>
						I am part of the support team
					</NavLink>
        		</div>
			</div>
		</div>

	);
}

export default DialogBox;
