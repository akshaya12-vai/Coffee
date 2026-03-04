import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton
} from "@mui/material";
import { Link } from "react-router-dom"; // <-- add this
import SearchIcon from '@mui/icons-material/Search';
function Navbar(){

return(


<AppBar sx={{ backgroundColor: "#5C3A21" }}>
  <Toolbar>
      <Typography variant="h6" sx={{fontFamily:'fantasy'}}>
          ☕️ Its Time to Break
      </Typography>
<Box sx={{flexGrow:0.1}}/>

  <Button component={Link} to="/" color="inherit" sx={{ mx: 1 }}>
        Home
        </Button>
        <Button component={Link} to="/about" color="inherit" sx={{ mx: 1 }}>
          About
        </Button>
        <Button component={Link} to="/contct" color="inherit" sx={{ mx: 1 }}>
          Contact
        </Button>
        
  </Toolbar>
</AppBar>
);
}
export default Navbar