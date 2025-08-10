import React from "react";
import { Box, Container, Stack, Title, Text, Group, Button, Card, rem } from "@mantine/core";
import bg_sand from "../assets/bg_sand.png"; // Import the background image

const SupportSection = () => {
	return (
		<Box
			py={{ base: 60, md: 100 }}
			id="support"
			style={{
				position: "relative",
				display: "flex",
				alignItems: "center",
				backgroundImage: `url(${bg_sand})`,
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundRepeat: "no-repeat",
			}}
		>
			{/* Cloud decorations */}
			<Box
				style={{
					position: "absolute",
					top: 50,
					right: "20%",
					width: 150,
					height: 80,
					borderRadius: "50%",
					background: "rgba(255, 255, 255, 0.3)",
					filter: "blur(20px)",
				}}
			/>
			<Box
				style={{
					position: "absolute",
					top: 100,
					left: "10%",
					width: 120,
					height: 60,
					borderRadius: "50%",
					background: "rgba(255, 255, 255, 0.2)",
					filter: "blur(15px)",
				}}
			/>

			<Container w={1600} style={{ position: "relative", zIndex: 1 }}>
				<Card
					shadow="xl"
					radius="xl"
					p={{ base: "xl", md: 60 }}
					style={{
						backgroundColor: "#FFF8DC",
						maxWidth: 1400,
						margin: "0 auto",
					}}
				>
					<Stack gap="xl">
						{/* Support Section */}
						<Stack gap="md" align="center" ta="center">
							<Title
								order={2}
								size={rem(42)}
								c="#D2691E"
								style={{
									fontFamily: "'Sansita One', cursive",
								}}
							>
								Bantuan
							</Title>
							<Text size="lg" c="#8B4513">
								Jika Anda memiliki pertanyaan atau memerlukan bantuan, silakan
								hubungi tim dukungan kami.
							</Text>
							<Group gap="md" mt="md">
								<Button
									size="md"
									radius="xl"
									style={{
										backgroundColor: "#2C7A8A",
										color: "white",
										fontFamily: "'Sansita One', cursive",
										fontWeight: 400,
										"&:hover": {
											backgroundColor: "#245F6B",
										},
									}}
								>
									Email
								</Button>
								<Button
									size="md"
									radius="xl"
									style={{
										backgroundColor: "#2C7A8A",
										color: "white",
										fontFamily: "'Sansita One', cursive",
										fontWeight: 400,
										"&:hover": {
											backgroundColor: "#245F6B",
										},
									}}
								>
									Formulir Kontak
								</Button>
							</Group>
						</Stack>

						{/* Divider */}
						<Box
							style={{
								height: 2,
								backgroundColor: "#E6D4A3",
								margin: "40px 0",
							}}
						/>

						{/* Connect Your Chubs Account Section */}
						<Stack gap="md" align="center" ta="center">
							<Title
								order={2}
								size={rem(36)}
								c="#D2691E"
								style={{
									fontFamily: "'Sansita One', cursive",
								}}
							>
								Hubungkan Akun Chubs Anda
							</Title>
							<Text size="lg" c="#8B4513">
								Jika Anda memiliki pertanyaan atau memerlukan bantuan, silakan
								hubungi tim dukungan kami.
							</Text>
							<Button
								component="a"
								href="https://tawk.to/chat/67f9111ed014271912746be8/1ioieloaf"
								target="_blank"
								size="lg"
								radius="xl"
								mt="md"
								style={{
									backgroundColor: "#2C7A8A",
									color: "white",
									fontFamily: "'Sansita One', cursive",
									fontWeight: 400,
									fontSize: rem(18),
									padding: "12px 40px",
									"&:hover": {
										backgroundColor: "#245F6B",
									},
								}}
							>
								Bicaralah Dengan Kami
							</Button>
						</Stack>
					</Stack>
				</Card>
			</Container>
		</Box>
	);
};

export default SupportSection;
