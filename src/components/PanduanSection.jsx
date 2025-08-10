import React from "react";
import {
	Box,
	Button,
	Container,
	Grid,
	Group,
	Image,
	Modal,
	rem,
	Stack,
	Text,
	Title,
	Card,
} from "@mantine/core";

const PanduanSection = ({
	isMobile,
	panduan_cat,
	tutorials,
	openedVid,
	selectedVideo,
	setSelectedVideo,
	setOpenedVid,
}) => {
	const handleCardClick = (item) => {
		setSelectedVideo(item);
		setOpenedVid(true);
	};

	const handleCloseModal = () => {
		setOpenedVid(false);
		// Reset video after modal animation completes
		setTimeout(() => {
			setSelectedVideo(null);
		}, 200);
	};
	return (
		<>
			<Box
				py={{ base: 60, md: 100 }}
				id="panduan"
				style={{
					position: "relative",
					overflow: "visible",
				}}
			>
				{/* Cat decoration - absolute position */}
				<Box
					style={{
						position: "absolute",
						right: isMobile ? -270 : 0,
						top: isMobile ? -370 : -190,
						transform: isMobile ? "scale(0.4)" : "scale(1)",
						zIndex: 1,
						pointerEvents: 'none'
					}}
				>
					<Image
						src={panduan_cat}
						alt="CUAN Cat"
						height={isMobile ? 700 : 500}
						w={"auto"}
						style={{ pointerEvents: 'none' }}  // Tambahkan ini
						/>
				</Box>

				<Container size="xl" style={{ position: "relative", zIndex: 1 }}>
					<Stack gap="xl">
						{/* Section Title */}
						<Stack gap="xs" align="center" ta="center" mb="xl">
							<Title
								order={2}
								size={rem(42)}
								c="white"
								style={{
									fontFamily: "'Sansita One', cursive",
								}}
							>
								Panduan
							</Title>
							<Text size="xl" c="white" fw={500}>
								Konversikan poin game menjadi uang tunai sungguhan
							</Text>
						</Stack>

						{/* Tutorial Cards Grid */}
						<Grid gutter={{ base: "md", md: "lg" }}>
							{tutorials.map((item) => (
								<Grid.Col key={item.id} span={{ base: 12, sm: 6, md: 3 }}>
									<Card
										shadow="xl"
										radius="lg"
										p={0}
										onClick={() => handleCardClick(item)}
										style={{
											backgroundColor: "white",
											overflow: "hidden",
											cursor: "pointer",
											transition: "all 0.3s ease",
											transform: "translateY(0)",
										}}
										onMouseEnter={(e) => {
											e.currentTarget.style.transform = "translateY(-5px)";
											e.currentTarget.style.boxShadow =
												"0 10px 30px rgba(0,0,0,0.2)";
										}}
										onMouseLeave={(e) => {
											e.currentTarget.style.transform = "translateY(0)";
											e.currentTarget.style.boxShadow = "";
										}}
									>
										<Box
											style={{
												position: "relative",
												paddingTop: "56.25%", // 16:9 aspect ratio
												backgroundColor: "#6EB5D0",
												borderRadius: "16px",
												margin: "20px",
												overflow: "hidden",
											}}
										>
											{/* Thumbnail */}
											<Image
												src={item.thumbnail}
												alt={item.title}
												style={{
													position: "absolute",
													top: "50%",
													left: "50%",
													transform: "translate(-50%, -50%)",
													width: "100%",
													height: "100%",
													objectFit: "cover",
												}}
											/>

											{/* Play button overlay */}
											<Box
												style={{
													position: "absolute",
													top: "50%",
													left: "50%",
													transform: "translate(-50%, -50%)",
													width: 60,
													height: 60,
													borderRadius: "50%",
													backgroundColor: "rgba(255, 255, 255, 0.9)",
													display: "flex",
													alignItems: "center",
													justifyContent: "center",
													transition: "all 0.3s ease",
												}}
												onMouseEnter={(e) => {
													e.currentTarget.style.backgroundColor =
														"rgba(255, 255, 255, 1)";
													e.currentTarget.style.transform =
														"translate(-50%, -50%) scale(1.1)";
												}}
												onMouseLeave={(e) => {
													e.currentTarget.style.backgroundColor =
														"rgba(255, 255, 255, 0.9)";
													e.currentTarget.style.transform =
														"translate(-50%, -50%) scale(1)";
												}}
											>
												{/* Play icon */}
												<svg
													width="24"
													height="24"
													viewBox="0 0 24 24"
													fill="none"
													style={{ marginLeft: 3 }}
												>
													<path d="M8 5v14l11-7z" fill="#6EB5D0" />
												</svg>
											</Box>

											{/* Number badge */}
											<Box
												style={{
													position: "absolute",
													top: 10,
													left: 10,
													width: 30,
													height: 30,
													borderRadius: "50%",
													backgroundColor: "rgba(255, 255, 255, 0.9)",
													display: "flex",
													alignItems: "center",
													justifyContent: "center",
												}}
											>
												<Text size="sm" fw={700} c="#6EB5D0">
													{item.id}
												</Text>
											</Box>
										</Box>

										<Stack gap="xs" p="md" pt={0}>
											<Title
												order={5}
												size="lg"
												ta="center"
												style={{
													fontFamily: "'Sansita One', cursive",
												}}
											>
												{item.title}
											</Title>
											<Text size="sm" c="dimmed" ta="center">
												{item.description}
											</Text>
										</Stack>
									</Card>
								</Grid.Col>
							))}
						</Grid>

						{/* Download buttons */}
						<Group gap="md" justify="center" mt="xl">
							<Button
								component="a"
								fullWidth={isMobile ? true : false}
								target="_blank"
								href="https://register.hidupcuan.org/versi-terbaru"
								size="lg"
								radius="xl"
								variant="filled"
								style={{
									backgroundColor: "#2C7A8A",
									fontFamily: "'Sansita One', cursive",
									fontSize: rem(16),
									fontWeight: 400,
									padding: "10px 30px",
								}}
								styles={{
									root: {
										"&:hover": {
											backgroundColor: "#245F6B",
										},
									},
								}}
							>
								Download CUAN APK
							</Button>
							<Button
								component="a"
								target="_blank"
								href="https://neol.ink/apkneo"
								fullWidth={isMobile ? true : false}
								size="lg"
								radius="xl"
								variant="outline"
								style={{
									borderColor: "#fff",
									color: "#fff",
									fontFamily: "'Sansita One', cursive",
									fontSize: rem(16),
									fontWeight: 400,
									padding: "10px 30px",
								}}
								styles={{
									root: {
										"&:hover": {
											backgroundColor: "rgba(44, 122, 138, 0.1)",
										},
									},
								}}
							>
								Download Neoparty APK
							</Button>
						</Group>
					</Stack>
				</Container>

				{/* Decorative elements */}
				<Box
					style={{
						position: "absolute",
						left: -20,
						bottom: 100,
						opacity: 0.5,
						zIndex: 0,
					}}
				>
					{[...Array(4)].map((_, i) => (
						<Box
							key={i}
							style={{
								width: 8,
								height: 8,
								borderRadius: "50%",
								backgroundColor: "white",
								marginBottom: i < 3 ? 10 : 0,
							}}
						/>
					))}
				</Box>
			</Box>

			<Modal
				opened={openedVid}
				onClose={handleCloseModal}
				size="xl"
				centered
				padding="md"
				styles={{
					content: {
						backgroundColor: "rgb(95, 159, 227)",
						borderRadius: 16,
					},
					header: {
						backgroundColor: "rgb(95, 159, 227)",
					},
					title: {
						color: "white",
						fontFamily: "'Sansita One', cursive",
						fontSize: rem(24),
					},
					close: {
						// color: "white",
						"&:hover": {
							backgroundColor: "rgba(255, 255, 255, 0.1)",
						},
					},
				}}
				title={selectedVideo?.title || ""}
			>
				{selectedVideo && (
					<Box>
						<Box
							style={{
								position: "relative",
								paddingTop: "56.25%", // 16:9 aspect ratio
								backgroundColor: "#000",
								borderRadius: 8,
								overflow: "hidden",
							}}
						>
							<iframe
								style={{
									position: "absolute",
									top: 0,
									left: 0,
									width: "100%",
									height: "100%",
									border: "none",
								}}
								src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
								title={selectedVideo.title}
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
								allowFullScreen
							/>
						</Box>
						<Text size="sm" mt="md" style={{ color: "#fff" }}>
							{selectedVideo.description}
						</Text>
					</Box>
				)}
			</Modal>
		</>
	);
};

export default PanduanSection;
