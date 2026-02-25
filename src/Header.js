import logo from './logo.svg';
import './App.css';

const Header = () => {
    return (
        <header className="App-header">
            <container className="App-header container flex flex-row">
                <img src={logo} className="App-logo" alt="React logo" />
            </container>
        </header>
    )
}

export default Header;