import React from 'react';
import { Button, Tooltip } from '@mui/material';
import CommentOutlinedIcon from '@mui/icons-material/CommentOutlined';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CommunityIconButton = () => {
    // Optional vibration on click (supports mobile)
    const handleClick = () => {
        if ("vibrate" in navigator) {
            navigator.vibrate(100);
        }
    };

    return (
        <Link to="/community">
            <Tooltip title="Community Chat" placement="left" arrow>
                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="fixed bottom-6 right-6 z-[1000]"
                >
                    <Button
                        aria-label="Community Icon"
                        onClick={handleClick}
                        className="
                            rounded-s-3xl 
                            w-14 h-14 
                            p-0 flex items-center justify-center
                            bg-gradient-to-r from-purple-600 to-orange-600
                            hover:from-purple-700 hover:to-orange-700
                            shadow-lg shadow-purple-500/40
                            hover:shadow-purple-500/50
                            transition-all duration-300
                        "
                    >
                        <CommentOutlinedIcon 
                            fontSize="large" 
                            sx={{ color: 'white' }} 
                        />
                    </Button>
                </motion.div>
            </Tooltip>
        </Link>
    );
};

export default CommunityIconButton;
