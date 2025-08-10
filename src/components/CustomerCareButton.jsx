import React, { useState } from "react";
import { Button, Box, Text, Transition } from "@mantine/core";
import { IconHeadset, IconMessageCircle } from "@tabler/icons-react";

const CustomerCareButton = ({ liveChatUrl = "#" }) => {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<Box
			style={{
				position: "fixed",
				bottom: 20,
				right: 20,
				zIndex: 1000,
			}}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			<Button
				component="a"
				href={liveChatUrl}
				target="_blank"
				rel="noopener noreferrer"
				size="lg"
				radius="xl"
				leftSection={<IconHeadset size={24} />}
				style={{
					backgroundColor: "#FFD93D",
					color: "#1A748E",
					fontFamily: "'Sansita One', cursive",
					fontSize: "16px",
					padding: "12px 24px",
					boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
					transition: "all 0.3s ease",
					border: "2px solid transparent",
					minWidth: isHovered ? "200px" : "180px",
					"&:hover": {
						backgroundColor: "#FFC107",
						transform: "translateY(-3px)",
						boxShadow: "0 6px 25px rgba(0,0,0,0.3)",
						border: "2px solid #1A748E",
					},
				}}
			>
				<Text
					component="span"
					style={{
						display: "flex",
						alignItems: "center",
						gap: 8,
					}}
				>
					Hubungi Kami
				</Text>
			</Button>

			{/* Pulse Animation */}
			<Box
				style={{
					position: "absolute",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					width: "100%",
					height: "100%",
					borderRadius: "50px",
					backgroundColor: "#FFD93D",
					opacity: 0.3,
					animation: "pulse 2s infinite",
					pointerEvents: "none",
					zIndex: -1,
				}}
			/>

			<style>
				{`
          @keyframes pulse {
            0% {
              transform: translate(-50%, -50%) scale(1);
              opacity: 0.3;
            }
            50% {
              transform: translate(-50%, -50%) scale(1.2);
              opacity: 0.1;
            }
            100% {
              transform: translate(-50%, -50%) scale(1);
              opacity: 0.3;
            }
          }
        `}
			</style>
		</Box>
	);
};

export default CustomerCareButton;
