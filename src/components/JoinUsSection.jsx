import React from "react";
import { Box, Button, Container, Grid, Group, Image, rem, Stack, Text, Title } from "@mantine/core";

const JoinUsSection = ({ isMobile, isDimension1280, cloud_1, island_img, device_coin }) => {
	return (
		<Box
			py={{ base: 60, md: 100 }}
			id="join-us"
			style={{
				position: "relative",
				overflow: "hidden", // Contain absolute elements within section
			}}
		>
			{/* Cloud decorations - Now contained within section */}
			<Box
				style={{
					position: "absolute",
					left: isMobile ? -120 : -100,
					top: isDimension1280 ? 10 : isMobile ? -50 : 100,
					zIndex: 1,
					transform: isDimension1280
						? "scale(0.8)"
						: isMobile
						? "scale(0.4)"
						: "scale(1)",
					opacity: isMobile ? 0.6 : 1,
				}}
			>
				<Image src={cloud_1} alt="Cloud" width={isMobile ? 50 : 200} />
			</Box>
			<Box
				style={{
					position: "absolute",
					left: isDimension1280 ? -200 : -100,
					bottom: isDimension1280 ? -90 : -100,
					transform: isDimension1280 ? "scale(0.7)" : "scale(1)",
					zIndex: 1,
				}}
				visibleFrom="md"
			>
				<Image src={island_img} alt="Island" width={140} />
			</Box>
			{!isMobile && (
				<>
					<Box
						style={{
							position: "absolute",
							right: -50,
							top: -50,
							opacity: 0.6,
							zIndex: 0,
						}}
						visibleFrom="md"
					>
						<Image src={cloud_1} alt="Cloud" width={150} />
					</Box>
					<Box
						style={{
							position: "absolute",
							right: 20,
							top: 80,
							zIndex: 0,
						}}
					>
						<Image src={cloud_1} alt="Cloud" width={120} />
					</Box>
				</>
			)}

			<Container size="lg" style={{ position: "relative", zIndex: 1 }}>
				<Grid gutter={{ base: 40, md: 20 }} align="center">
					<Grid.Col span={{ base: 12, md: 6 }}>
						<Stack gap="sm">
							<Title
								order={1}
								size={isDimension1280 ? rem(30) : rem(30)}
								c="white"
								maw={500}
								ta={{ base: "center", md: "left" }}
								style={{
									fontFamily: "'Sansita One', cursive",
									lineHeight: 1.2,
								}}
							>
								Bergabunglah dengan CUAN dan Mulailah{" "}
								<Text
									component="span"
									c="#FFD93D"
									inherit
									style={{ fontFamily: "'Sansita One', cursive" }}
								>
									Menghasilkan{" "}
									<Text
										component="span"
										c="#fff"
										inherit
										style={{ fontFamily: "'Sansita One', cursive" }}
									>
										Penghasilan Hari Ini!
									</Text>{" "}
								</Text>
							</Title>
							<Text
								size="lg"
								c="white"
								opacity={0.95}
								fw={600}
								maw={500}
								style={{
									fontFamily: "Poppins, sans-serif",
									fontWeight: 600,
									fontStyle: "normal",
									fontSize: "20px",
									lineHeight: "32px",
									letterSpacing: "0%",
								}}
							>
								Mainkan game, selesaikan misi, dan tukarkan poin Anda menjadi uang
								tunai sungguhan. Ajak teman-teman Anda untuk meningkatkan
								penghasilan Anda!
							</Text>
							{/* Desktop - Side by side buttons */}
							<Group gap="md" visibleFrom="sm">
								<Button
									component="a"
									target="_blank"
									href="https://register.hidupcuan.org/versi-terbaru"
									size="lg"
									radius="xl"
									style={{
										backgroundColor: "#1A748E",
										fontFamily: "'Sansita One', cursive",
										fontWeight: 400,
										fontSize: rem(14),
										padding: "12px 30px",
										"&:hover": {
											backgroundColor: "#155A6E",
										},
									}}
								>
									Download CUAN APK
								</Button>
								<Button
									component="a"
									target="_blank"
									href="https://neol.ink/apkneo"
									size="lg"
									radius="xl"
									variant="outline"
									c="white"
									style={{
										borderColor: "white",
										borderWidth: 2,
										fontFamily: "'Sansita One', cursive",
										fontWeight: 400,
										fontSize: rem(14),
										padding: "12px 25px",
										"&:hover": {
											backgroundColor: "rgba(255, 255, 255, 0.1)",
											borderColor: "white",
										},
									}}
								>
									Download Neoparty APK
								</Button>
							</Group>

							{/* Mobile - Stacked full width buttons */}
							<Stack gap="md" hiddenFrom="sm">
								<Button
									component="a"
									target="_blank"
									href="https://register.hidupcuan.org/versi-terbaru"
									size="lg"
									radius="xl"
									fullWidth
									style={{
										backgroundColor: "#1A748E",
										fontFamily: "'Sansita One', cursive",
										fontSize: rem(16),
										padding: "12px 30px",
										"&:hover": {
											backgroundColor: "#155A6E",
										},
									}}
								>
									Download CUAN APK
								</Button>
								<Button
									component="a"
									target="_blank"
									href="https://neol.ink/apkneo"
									size="lg"
									radius="xl"
									variant="outline"
									c="white"
									fullWidth
									style={{
										zIndex: 2,
										borderColor: "white",
										borderWidth: 2,
										fontFamily: "'Sansita One', cursive",
										fontSize: rem(16),
										padding: "12px 25px",
										"&:hover": {
											backgroundColor: "rgba(255, 255, 255, 0.1)",
											borderColor: "white",
										},
									}}
								>
									Download Neoparty APK
								</Button>
							</Stack>
						</Stack>
					</Grid.Col>
					<Grid.Col span={{ base: 12, md: 6 }}>
						<Box style={{ position: "relative" }}>
							{/* Sunburst effect behind image */}
							<Box
								style={{
									position: "absolute",
									top: "50%",
									left: "50%",
									transform: "translate(-50%, -50%)",
									width: "120%",
									height: "120%",
									background:
										"radial-gradient(circle, rgba(255, 217, 61, 0.3) 0%, transparent 70%)",
									filter: "blur(40px)",
									zIndex: -1,
								}}
							/>
							<Box style={{ transform: "scale(1.5)" }}>
								<Image
									src={device_coin}
									alt="CUAN App Screenshot"
									style={{
										width: "100%",
										height: "auto",
										maxWidth: 500,
										margin: "0 auto",
										display: "block",
									}}
								/>
							</Box>
						</Box>
					</Grid.Col>
				</Grid>
			</Container>
		</Box>
	);
};

export default JoinUsSection;
