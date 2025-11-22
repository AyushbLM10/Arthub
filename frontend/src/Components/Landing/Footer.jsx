import { Box, TextField, IconButton } from "@mui/material";
import MailIcon from "@mui/icons-material/Mail";

export default function Footer() {
  return (
    <Box className="bg-[#181818] text-white py-12 px-8 md:px-16 mt-20">
      <div className="grid grid-cols-2 gap-10">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-r from-[#ff44cc] to-[#ff8848] rounded-full flex items-center justify-center">
              🎨
            </div>
            <h2 className="text-lg font-semibold">arthub</h2>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed text-lg">
            Connecting artists and art lovers worldwide. Discover,
            collect, and support creativity.
          </p>
          
        </div>

        {/* Explore Section */}
        <div>
          <h3 className="font-semibold mb-3 text-lg">Explore</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">All Artworks</li>
            <li className="hover:text-white cursor-pointer">Featured Artists</li>
            <li className="hover:text-white cursor-pointer">Collections</li>
            <li className="hover:text-white cursor-pointer">New Arrivals</li>
          </ul>
        </div>

        {/* For Artists Section */}
        <div>
          <h3 className="font-semibold mb-3 text-lg">For Artists</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-white cursor-pointer">Start Selling</li>
            <li className="hover:text-white cursor-pointer">Artist Resources</li>
            <li className="hover:text-white cursor-pointer">Pricing</li>
            <li className="hover:text-white cursor-pointer">Success Stories</li>
          </ul>
        </div>

        {/* Stay Updated */}
        <div>
          <h3 className="font-semibold mb-3 text-lg">Stay Updated</h3>
          <p className="text-gray-300 text-sm mb-4">
            Get the latest artworks and exclusive deals
          </p>
          <div className="flex items-center bg-[#242424] rounded-xl px-3 py-1">
            <TextField
              placeholder="Your email"
              variant="standard"
              fullWidth
              InputProps={{ disableUnderline: true, className: "text-white" }}
              sx={{
                input: { color: "white", fontSize: "14px" },
              }}
            />
            <IconButton className="ml-2 bg-gradient-to-r from-[#c758ff] to-[#ff45a0] text-white rounded-xl hover:opacity-90">
              <MailIcon />
            </IconButton>
          </div>
        </div>

      </div>
    </Box>
  );
}
