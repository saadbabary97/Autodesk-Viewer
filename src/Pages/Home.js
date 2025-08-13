import React, { Component } from 'react';
import { AppBar, Toolbar, Typography, IconButton, Button, FormControl, Select, Dialog,
    MenuItem, DialogTitle, DialogContentText, DialogContent, DialogActions, InputLabel } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { withRouter } from 'react-router-dom';
import { getSelection } from './Viewer/ViewerFunctions';
import './Home.css';

class Home extends Component {
    
    constructor(props){
        super(props);

        this.state = {
            open: false,
            DoorFinish: "Satin"
        };
    };

    handleClose = () => {
        this.setState({
            open: false
        })
    };

    handleChange = (event) => {
        this.setState({
            DoorFinish: event.target.value
        })
    };

    handleClickOpen = () => {
        this.setState({
            open: true
        })
    };

    goToViewer = () => {
        this.props.history.push('/viewer');
    };

    render(){

        const {DoorFinish, open} = this.state;

        return(
            <div className='viewer-home'>
                 <AppBar position="static" className="modern-appbar">
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                            className="menu-button"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }} className="brand-title">
                            Devflovv Dev
                        </Typography>
                        <div className="header-buttons">
                            <Button 
                                color="inherit" 
                                onClick={this.goToViewer}
                                className="viewer-button"
                                variant="contained"
                            >
                                🚀 Launch 3D Viewer
                            </Button>
                            <Button 
                                color="inherit" 
                                onClick={this.handleClickOpen}
                                className="update-button"
                                variant="outlined"
                            >
                                Update Door Finish
                            </Button>
                        </div>
                    </Toolbar>
                </AppBar>

                <div className="home-content">
                    <div className="hero-section-home">
                        <div className="hero-content-home">
                            <h1 className="main-title">Welcome to Autodesk Viewer</h1>
                            <p className="main-subtitle">Experience your 3D designs like never before</p>
                            <Button 
                                onClick={this.goToViewer}
                                className="cta-button"
                                variant="contained"
                                size="large"
                            >
                                🚀 Launch Amazing 3D Viewer
                            </Button>
                        </div>
                    </div>
                </div>

                <Dialog
                    open={open}
                    onClose={this.handleClose}
                    className="modern-dialog"
                    PaperProps={{
                        className: "dialog-paper"
                    }}
                >
                <DialogTitle className="dialog-title">
                    <span className="dialog-icon">🚪</span>
                    Door Finish Update
                </DialogTitle>
                <DialogContent>
                    <DialogContentText className="dialog-description">
                        Select the desired door finish value to update your 3D model.
                    </DialogContentText>
                    <FormControl sx={{ m: 2, minWidth: 200 }} size="small" className="form-control">
                    <InputLabel className="input-label">Door Finish</InputLabel>
                    <Select
                        value={DoorFinish}
                        label="Door Finish"
                        onChange={this.handleChange}
                        className="door-select"
                    >
                        <MenuItem value="Satin" className="menu-item">Satin</MenuItem>
                        <MenuItem value="Varnish" className="menu-item">Varnish</MenuItem>
                        <MenuItem value="Veneer" className="menu-item">Veneer</MenuItem>
                        <MenuItem value="Gloss" className="menu-item">Gloss</MenuItem>
                    </Select>
                    </FormControl>

                </DialogContent>
                <DialogActions className="dialog-actions">
                    <Button onClick={this.handleClose} className="cancel-button">
                        Cancel
                    </Button>
                    <Button 
                        onClick={() => getSelection(DoorFinish)} 
                        className="save-button"
                        variant="contained"
                    >
                        Save Changes
                    </Button>
                </DialogActions>
            </Dialog>
            </div>
        )
    }
};

// Wrap with withRouter to get history prop
export default withRouter(Home);