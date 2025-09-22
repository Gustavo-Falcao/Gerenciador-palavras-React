import Greeting from './Greeting';
function ProfilePage(props) {
    return (
        <Greeting name = {props.name} />
    )
}

export default ProfilePage;