import React, { Component } from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Viewer from './Pages/Viewer/Viewer';
import './App.css';

class App extends Component {
    render() {
        return (
            <Router>
                <div>
                    <Switch>
                        <Route path="/" exact component={Home} />
                        <Route path="/viewer" component={Viewer} />
                    </Switch>
                </div>
            </Router>
        );
    }
}

export default App;