/* ************************************************************************** */

/*
    Application: TrackFit
    File name: App.js
*/

/* ************************************************************************** */

import { RouterProvider, createBrowserRouter } from "react-router-dom";

import RootLayout from "./components/Root";
import HomePage from "./components/HomePage";
import SupportRoleUserRegisterPage 
	from "./components/SupportRoleUserRegisterPage";
import GoalOrientedUserRegisterPage 
	from "./components/GoalOrientedUserRegisterPage";
import LoginPage from "./components/LoginPage";
import { AuthorizationService } from "./services/authorizationService";
import SupportRoleUserDashboard from "./components/SupportRoleUserDashboard";
import GoalOrientedUserDashboard from "./components/GoalOrientedUserDashboard";
import ClientListPage from "./components/ClientListPage";
import ClientPage from "./components/ClientPage";
import RecommendWorkoutPage from "./components/RecommendWorkoutPage";
import CreateWorkoutPage from "./components/CreateWorkoutPage";
import WorkoutListPage from "./components/WorkoutListPage";
import WorkoutPage from "./components/WorkoutPage";

import "./css/index.css";

/* ************************************************************************** */

const router = createBrowserRouter([
	{
		path: "/", 
		element: <RootLayout/>,
		children: [
			{ 
				index: true, 
				element: <HomePage/> 
			}, 
			{
				path: "supportroleuserregister",
				element: <SupportRoleUserRegisterPage />
			},
			{
				path: "goalorienteduserregister",
				element: <GoalOrientedUserRegisterPage />
			}, 
			{
				path: "login",
				element: <LoginPage/>
			},
			{
				path: "supportroleuserdashboard/:userId",
				element: <SupportRoleUserDashboard/>
			},
			{
				path: "goalorienteduserdashboard/:userId",
				element: <GoalOrientedUserDashboard/>
			},
			{
				path: "clientlistpage/:userId",
				element: <ClientListPage/>
			},
			{
				path: "clientpage/:userId/:clientId",
				element: <ClientPage/>
			},
			{
				path: "recommendworkoutpage/:userId/:clientId",
				element: <RecommendWorkoutPage/>
			},
			{
				path: "createworkoutpage/:userId/:clientId",
				element: <CreateWorkoutPage/>
			},
			{
				path: "workoutlistpage/:userId",
				element: <WorkoutListPage/>
			},
			{
				path: "workoutpage/:userId/:workoutId",
				element: <WorkoutPage/>
			}
		]
	}
]);

/* ************************************************************************** */

function App() {
	return (
		<AuthorizationService>
			<RouterProvider router = { router } />
		</AuthorizationService>
	);
}

/* ************************************************************************** */

export default App;

/* ************************************************************************** */