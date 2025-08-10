import { Box, Card, Container, Image, rem, Stack, Text, Title, Group, Button } from "@mantine/core";
import { IconBolt, IconRocket, IconShieldCheck } from "@tabler/icons-react";
import React from "react";

const poppinsStyle = {
  fontFamily: 'Poppins',
  fontWeight: 600, // SemiBold
  fontSize: '16px',
  lineHeight: '24px',
  textAlign: 'center'
};

const AboutUsSection = ({ isDimension1280, isMobile, cloud_1, bg_text, device_left }) => {
	return (
		<Box
			py={{ base: 60, md: 100 }}
			id="tentang-kami"
			style={{
				position: "relative",
				overflow: "hidden", // Contain absolute elements
			}}
		>
			<Box
				style={{
					position: "absolute",
					bottom: 90,
					left: isDimension1280 ? -100 : 100,
					zIndex: 1,
				}}
			>
				<Image
					src={cloud_1}
					alt="Coins"
					style={{
						width: isMobile ? 200 : 300,
						height: "auto",
						transform: "rotate(-15deg)",
					}}
				/>
			</Box>
			<Container size="xl" style={{ position: "relative", zIndex: 1 }}>
				<Stack gap="xl">
					{/* Section Title */}
					<Stack gap="xs" align="center" ta="center" mb="xl">
						<Title
							order={2}
							size={isMobile ? rem(32) : rem(42)}
							c="white"
							style={{
								fontFamily: "'Sansita One', cursive",
							}}
						>
							Tentang Kami
						</Title>
						<Text
						size={isMobile ? "md" : "lg"}
						maw={isMobile ? 320 : 500}
						c="white"
						fw={600}
						style={poppinsStyle}
						>
						CUAN adalah platform aman yang memungkinkan Anda mengelola poin
						permainan Anda.
						</Text>

						<Text
						size={isMobile ? "md" : "lg"}
						maw={isMobile ? 320 : 500}
						c="white"
						fw={600}
						style={poppinsStyle}
						>
						Anda dapat melakukan deposit, withdraw, dan memeriksa saldo Anda dengan
						mudah.
						</Text>
					</Stack>

					{/* Main Content - Mobile Stack Layout */}
					{isMobile ? (
						<Stack align="center" gap="xs">
							{/* Device Image for Mobile */}
							<Box style={{ marginBottom: 10, zIndex: 3 }}>
								<Image
									src={device_left}
									alt="CUAN Mobile Device"
									style={{
										width: 450,
										height: "auto",
									}}
								/>
							</Box>

							{/* Content Card for Mobile */}
							<Box style={{ width: "100%", marginTop: 20 }}>
								<Card
									shadow="xl"
									radius="xl"
									style={{
										backgroundColor: "#FFF8DC",
										border: "1px solid #000000",
										padding: 0,
										position: "relative",
										overflow: "hidden",
									}}
								>
									{/* Background texture/pattern from bg_text */}
									<Box
										style={{
											position: "absolute",
											top: 0,
											left: 0,
											right: 0,
											bottom: 0,
											backgroundImage: `url(${bg_text})`,
											backgroundSize: "cover",
											backgroundPosition: "center",
											backgroundRepeat: "no-repeat",
											opacity: 0.05,
											zIndex: 0,
										}}
									/>

									{/* Content wrapper */}
									<Box
										style={{
											position: "relative",
											zIndex: 1,
											padding: "50px 20px 40px 20px",
										}}
									>
										<Stack gap="lg">
											<Title
												order={3}
												size={rem(26)}
												c="#8B4513"
												ta="center"
												fw={900}
												style={{
													fontFamily: "'Sansita One', cursive",
												}}
											>
												Temukan Pengalaman CUAN
											</Title>
											<Text size="sm" c="#5D4037" ta="center" px="md">
												CUAN menyediakan cara yang ramah pengguna dan aman
												untuk mengelola token game Anda, memberikan Anda
												lebih banyak kendali dan fleksibilitas.
											</Text>

											<Stack gap="sm" px="md">
												<Group gap="sm" align="flex-start" wrap="nowrap">
													<Box
														style={{
															width: 30,
															height: 30,
															minWidth: 30,
															borderRadius: "50%",
															backgroundColor: "#FF9800",
															display: "flex",
															alignItems: "center",
															justifyContent: "center",
															flexShrink: 0,
														}}
													>
														<IconShieldCheck size={20} color="white" />
													</Box>
													<Text
														size="sm"
														c="#5D4037"
														ta="left"
														style={{ flex: 1 }}
													>
														Platform aman untuk mengelola poin permainan
													</Text>
												</Group>
												<Group gap="sm" align="flex-start" wrap="nowrap">
													<Box
														style={{
															width: 30,
															height: 30,
															minWidth: 30,
															borderRadius: "50%",
															backgroundColor: "#FF9800",
															display: "flex",
															alignItems: "center",
															justifyContent: "center",
															flexShrink: 0,
														}}
													>
														<IconBolt size={20} color="white" />
													</Box>
													<Text
														size="sm"
														c="#5D4037"
														ta="left"
														style={{ flex: 1 }}
													>
														Mudah untuk melakukan deposit, withdraw, dan
														memantau saldo.
													</Text>
												</Group>
												<Group gap="sm" align="flex-start" wrap="nowrap">
													<Box
														style={{
															width: 30,
															height: 30,
															minWidth: 30,
															borderRadius: "50%",
															backgroundColor: "#FF9800",
															display: "flex",
															alignItems: "center",
															justifyContent: "center",
															flexShrink: 0,
														}}
													>
														<IconRocket size={20} color="white" />
													</Box>
													<Text
														size="sm"
														c="#5D4037"
														ta="left"
														style={{ flex: 1 }}
													>
														Konversikan poin game menjadi uang tunai
														sungguhan
													</Text>
												</Group>
											</Stack>

											<Stack w="100%" gap="sm" px="md" mt="md">
												<Button
													component="a"
													target="_blank"
													href="https://register.hidupcuan.org/versi-terbaru"
													size="lg"
													radius="xl"
													fullWidth
													style={{
														backgroundColor: "#2C7A8A",
														fontFamily: "'Sansita One', cursive",
														fontWeight: 400,
														fontSize: rem(16),
														padding: "12px 20px",
														"&:hover": {
															backgroundColor: "#245F6B",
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
													fullWidth
													style={{
														borderColor: "#2C7A8A",
														color: "#2C7A8A",
														fontFamily: "'Sansita One', cursive",
														fontWeight: 400,
														fontSize: rem(16),
														padding: "12px 20px",
														"&:hover": {
															backgroundColor:
																"rgba(44, 122, 138, 0.1)",
														},
													}}
												>
													Download Neoparty APKaaa
												</Button>
											</Stack>
										</Stack>
									</Box>
								</Card>
							</Box>
						</Stack>
					) : (
						/* Desktop Layout */
						<Box
							style={{
								position: "relative",
								width: "100%",
								display: "flex",
								justifyContent: "center",
								alignItems: "center",
								minHeight: 450,
							}}
						>
							{/* Device - Absolute Position */}
							<Box
								style={{
									position: "absolute",
									left: -20,
									top: -100,
									zIndex: 3,
								}}
							>
								<Image
									src={device_left}
									alt="CUAN Mobile Device"
									style={{
										width: { base: 200, md: 200 },
										height: "auto",
									}}
								/>
							</Box>

							{/* Content Card with bg_text background */}
							<Box
								style={{
									width: "100%",
									maxWidth: 1000,
									marginLeft: { base: 0, md: 100 },
								}}
							>
								<Card
									shadow="none"
									radius="xl"
									ml={"5%"}
									style={{
										width: "100%",
										transform: "scale(1.1)",
										backgroundColor: "transparent",
										backgroundImage: `url(${bg_text})`,
										backgroundSize: "contain",
										backgroundPosition: "center",
										backgroundRepeat: "no-repeat",
									}}
								>
									{/* Centered content wrapper */}
									<Box
										style={{
											position: "relative",
											zIndex: 1,
											minHeight: 400,
											display: "flex",
											alignItems: "center",
											justifyContent: "center",
											marginLeft: "15%",
											padding: {
												base: "40px 30px",
												md: "50px 60px 50px 350px",
											},
										}}
									>
										<Stack gap="sm" style={{ width: "100%", maxWidth: 700 }}>
											<Title
												order={3}
												size={rem(36)}
												c="#8B4513"
												ta="center"
												fw={900}
												mt={10}
												style={{
													fontFamily: "'Sansita One', cursive",
												}}
											>
												Temukan Pengalaman CUAN
											</Title>
											<Text
												maw={"60%"}
												size="sm"
												c="#5D4037"
												ta="justify"
												ml={"15%"}
											>
												CUAN menyediakan cara yang ramah pengguna dan aman
												untuk mengelola token game Anda, memberikan Anda
												lebih banyak kendali dan fleksibilitas.
											</Text>

											<Stack gap="md" ml={"14%"}>
												<Group gap="md" align="center" justify="left">
													<Box
														style={{
															width: 30,
															height: 30,
															borderRadius: "50%",
															backgroundColor: "#FF9800",
															display: "flex",
															alignItems: "center",
															justifyContent: "center",
															flexShrink: 0,
														}}
													>
														<IconShieldCheck size={20} color="white" />
													</Box>
													<Text size="sm" c="#5D4037">
														Platform aman untuk mengelola poin permainan
													</Text>
												</Group>
												<Group gap="sm" align="center" justify="left">
													<Box
														style={{
															width: 30,
															height: 30,
															borderRadius: "50%",
															backgroundColor: "#FF9800",
															display: "flex",
															alignItems: "center",
															justifyContent: "center",
															flexShrink: 0,
														}}
													>
														<IconBolt size={20} color="white" />
													</Box>
													<Text size="sm" c="#5D4037">
														Mudah untuk melakukan deposit, withdraw, dan
														memantau saldo.
													</Text>
												</Group>
												<Group gap="md" align="center" justify="left">
													<Box
														style={{
															width: 30,
															height: 30,
															borderRadius: "50%",
															backgroundColor: "#FF9800",
															display: "flex",
															alignItems: "center",
															justifyContent: "center",
															flexShrink: 0,
														}}
													>
														<IconRocket size={20} color="white" />
													</Box>
													<Text size="sm" c="#5D4037">
														Konversikan poin game menjadi uang tunai
														sungguhan
													</Text>
												</Group>
											</Stack>

											<Group gap="md" justify="center">
												<Button
													component="a"
													target="_blank"
													href="https://register.hidupcuan.org/versi-terbaru"
													size="lg"
													radius="xl"
													style={{
														backgroundColor: "#2C7A8A",
														fontFamily: "'Sansita One', cursive",
														fontWeight: 400,
														fontSize: rem(16),
														padding: "10px 30px",
														"&:hover": {
															backgroundColor: "#245F6B",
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
													style={{
														borderColor: "#2C7A8A",
														color: "#2C7A8A",
														fontFamily: "'Sansita One', cursive",
														fontWeight: 400,
														fontSize: rem(16),
														padding: "10px 30px",
														"&:hover": {
															backgroundColor:
																"rgba(44, 122, 138, 0.1)",
														},
													}}
												>
													Download Neoparty APK
												</Button>
											</Group>
										</Stack>
									</Box>
								</Card>
							</Box>
						</Box>
					)}
				</Stack>
			</Container>

			{/* Decorative clouds for this section - Hidden on mobile */}
			{!isMobile && (
				<Box
					style={{
						position: "absolute",
						right: isDimension1280 ? 70 : 300,
						top: 200,
						zIndex: 0,
					}}
				>
					<Image src={cloud_1} alt="Cloud" width={120} />
				</Box>
			)}
		</Box>
	);
};

export default AboutUsSection;
