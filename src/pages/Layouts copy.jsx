import React, { useState, useEffect } from "react";
import {
	AppShell,
	Burger,
	Group,
	Button,
	Text,
	Container,
	Title,
	Stack,
	Grid,
	Card,
	ThemeIcon,
	rem,
	useMantineTheme,
	Box,
	Anchor,
	Image,
	Center,
	em,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { Carousel } from "@mantine/carousel";
import "@mantine/carousel/styles.css";
import { IconRocket, IconShieldCheck, IconBolt } from "@tabler/icons-react";
import logo from "../assets/logo_header.png";
import banner_1 from "../assets/bg_naga.jpg";
import banner_2 from "../assets/hand_device_resized.png";
import cloud_1 from "../assets/cloud_1.png";
import device_coin from "../assets/device_coin.png";
import device_left from "../assets/device_left.png";
import island_img from "../assets/island_img.png";
import bg_text from "../assets/bg_text.png";
import panduan_cat from "../assets/panduan_cat.png";
import thumb_wd from "../assets/thumb_wd.png";
import TestimonialsSection from "../components/TestimonialsSection";
import FAQSection from "../components/FAQSection";
import SupportSection from "../components/SupportSection";
import FooterSection from "../components/FooterSection";
import CustomerCareButton from "../components/CustomerCareButton";

const Layouts = () => {
	const isMobile = useMediaQuery(`(max-width: ${em(768)})`);
	const [opened, { toggle }] = useDisclosure();
	const [activeLink, setActiveLink] = useState("ABOUT");
	const theme = useMantineTheme();

	// Handle scroll to update active link based on current section
	useEffect(() => {
		const handleScroll = () => {
			const sections = ["tentang-kami", "panduan", "testimonials", "faq", "features"];
			const scrollPosition = window.scrollY + 100;

			for (const section of sections) {
				const element = document.getElementById(section);
				if (element) {
					const { offsetTop, offsetHeight } = element;
					if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
						setActiveLink(section.toUpperCase().replace("-", " "));
						break;
					}
				}
			}
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const navLinks = [
		{ label: "TENTANG KAMI", href: "#tentang-kami" },
		{ label: "PANDUAN", href: "#panduan" },
		{ label: "TESTIMONIALS", href: "#testimonials" },
		// { label: "FEATURES", href: "#features" },
		{ label: "FAQ", href: "#faq" },
	];

	const bannerImages = [banner_1, banner_2];

	const handleNavClick = (e, link) => {
		e.preventDefault();
		setActiveLink(link.label);
		const targetId = link.href.replace("#", "");
		const element = document.getElementById(targetId);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<AppShell
			header={{ height: 90 }}
			navbar={{
				width: 300,
				breakpoint: "md",
				collapsed: { desktop: true, mobile: !opened },
			}}
			padding={0}
			styles={{
				main: {
					background: "linear-gradient(to bottom, #84b3f8, #56CAE9, #1FBFF8, #055D7D)",
					minHeight: "100vh",
					overflowX: "hidden",
				},
			}}
		>
			<AppShell.Header
				style={{
					backgroundColor: "#43B7C7E5",
					borderBottom: "none",
					fontFamily: "'Poppins', sans-serif",
				}}
			>
				<Container size="xl" h="100%">
					<Group h="100%" justify="space-between">
						{/* Logo */}
						<Box>
							<Image
								src={logo}
								alt="Cuan Logo"
								height={70}
								width="auto"
								fit="contain"
							/>
						</Box>

						{/* Desktop Navigation */}
						<Group gap={0} visibleFrom="md" h="100%">
							{navLinks.map((link) => (
								<Anchor
									key={link.label}
									href={link.href}
									c="white"
									size="sm"
									fw={500}
									px={20}
									onClick={(e) => handleNavClick(e, link)}
									style={{
										textDecoration: "none",
										letterSpacing: "0.5px",
										fontFamily: "'Poppins', sans-serif",
										backgroundColor:
											activeLink === link.label
												? "rgba(255, 255, 255, 0.2)"
												: "transparent",
										transition: "background-color 0.3s ease",
										cursor: "pointer",
										height: "100%",
										display: "flex",
										alignItems: "center",
										"&:hover": {
											backgroundColor:
												activeLink === link.label
													? "rgba(255, 255, 255, 0.3)"
													: "rgba(255, 255, 255, 0.1)",
										},
									}}
									underline="never"
								>
									{link.label}
								</Anchor>
							))}
							<Group gap={10} ml={30} h="100%" align="center">
								<Button
									component="a"
									target="_blank"
									href="https://register.hidupcuan.org/versi-terbaru"
									variant="filled"
									color="#1A748E"
									radius="xl"
									style={{
										fontFamily: "'Sansita One', cursive",
										backgroundColor: "#1A748E",
										fontWeight: 400,
										"&:hover": {
											backgroundColor: "#155A6E",
										},
									}}
								>
									Download Cuan APK
								</Button>
								<Button
									component="a"
									target="_blank"
									href="https://neol.ink/apkneo"
									variant="outline"
									color="white"
									radius="xl"
									style={{
										fontFamily: "'Sansita One', cursive",
										backgroundColor: "#49b6cc",
										fontWeight: 400,
										"&:hover": {
											backgroundColor: "#155A6E",
										},
									}}
								>
									Download Neo Party APK
								</Button>
							</Group>
						</Group>

						{/* Mobile Burger */}
						<Burger
							opened={opened}
							onClick={toggle}
							hiddenFrom="md"
							size="sm"
							color="white"
						/>
					</Group>
				</Container>
			</AppShell.Header>

			{/* Mobile Navigation */}
			<AppShell.Navbar py="md" px={4} style={{ backgroundColor: "#4BA3A8" }}>
				<Stack gap="xs">
					{navLinks.map((link) => (
						<Button
							key={link.label}
							variant="subtle"
							component="a"
							href={link.href}
							fullWidth
							c="white"
							justify="flex-start"
							onClick={(e) => {
								handleNavClick(e, link);
								toggle();
							}}
							style={{
								fontFamily: "'Poppins', sans-serif",
								backgroundColor:
									activeLink === link.label
										? "rgba(255, 255, 255, 0.2)"
										: "transparent",
								"&:hover": {
									backgroundColor:
										activeLink === link.label
											? "rgba(255, 255, 255, 0.3)"
											: "rgba(255, 255, 255, 0.1)",
								},
							}}
						>
							{link.label}
						</Button>
					))}
					<Stack gap="xs" mt="md">
						<Button
							component="a"
							target="_blank"
							href="https://register.hidupcuan.org/versi-terbaru"
							variant="filled"
							color="#1A748E"
							radius="xl"
							style={{
								fontFamily: "'Sansita One', cursive",
								backgroundColor: "#1A748E",
								fontWeight: 400,
								"&:hover": {
									backgroundColor: "#155A6E",
								},
							}}
						>
							Download Cuan APK
						</Button>
						<Button
							component="a"
							target="_blank"
							href="https://neol.ink/apkneo"
							variant="outline"
							color="white"
							radius="xl"
							style={{
								fontFamily: "'Sansita One', cursive",
								backgroundColor: "#49b6cc",
								fontWeight: 400,
								"&:hover": {
									backgroundColor: "#155A6E",
								},
							}}
						>
							Download Neo Party APK
						</Button>
					</Stack>
				</Stack>
			</AppShell.Navbar>

			<AppShell.Main>
				{/* Hero Section with Carousel - Full Width */}
				<Box px={{ base: "xs", sm: "sm", md: "md" }} py="sm">
					<Carousel
						withIndicators
						height={417}
						withControls={false}
						loop
						styles={{
							root: {
								borderRadius: theme.radius.xl,
								overflow: "hidden",
								zIndex: 2,
							},
							indicator: {
								backgroundColor: "white",
								width: 12,
								height: 4,
								transition: "width 250ms ease",
								"&[dataActive]": {
									width: 40,
									backgroundColor: "#4BA3A8",
								},
							},
							indicators: {
								bottom: 20,
							},
							control: {
								backgroundColor: "rgba(75, 163, 168, 0.8)",
								color: "white",
								border: "none",
								"&:hover": {
									backgroundColor: "rgba(75, 163, 168, 1)",
								},
							},
						}}
					>
						{bannerImages.map((image, index) => (
							<Carousel.Slide key={index}>
								<Image
									src={image}
									alt={`Banner ${index + 1}`}
									height="100%"
									style={{
										objectFit: "cover",
									}}
								/>
							</Carousel.Slide>
						))}
					</Carousel>
				</Box>

				{/* First Section */}
				<Box py={{ base: 60, md: 100 }} id="join-us" style={{ position: "relative" }}>
					{/* Cloud decorations */}
					<Box
						style={{
							position: "absolute",
							left: isMobile ? -180 : -100,
							top: isMobile ? -10 : 100,
						}}
					>
						<Image src={cloud_1} alt="Cloud" width={isMobile ? 50 : 200} />
					</Box>
					<Box
						style={{
							position: "absolute",
							left: -100,
							bottom: -200,
						}}
						visibleFrom="md"
					>
						<Image src={island_img} alt="Cloud" width={200} />
					</Box>
					<Box
						style={{
							position: "absolute",
							right: -50,
							top: -50,
							opacity: 0.6,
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
						}}
					>
						<Image src={cloud_1} alt="Cloud" width={120} />
					</Box>

					<Container size="lg" style={{ position: "relative", zIndex: 1 }}>
						<Grid gutter={{ base: 40, md: 60 }} align="center">
							<Grid.Col span={{ base: 12, md: 6 }}>
								<Stack gap="xl">
									<Title
										order={1}
										size={rem(38)}
										c="white"
										ta={{ base: "center", md: "justify" }}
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
									<Text size="lg" c="white" opacity={0.95}>
										Mainkan game, selesaikan misi, dan tukarkan poin Anda
										menjadi uang tunai sungguhan. Ajak teman-teman Anda untuk
										meningkatkan penghasilan Anda!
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

				{/* Tentang Kami Section */}
				<Box py={{ base: 60, md: 100 }} id="tentang-kami" style={{ position: "relative" }}>
					{/* Import useMediaQuery di bagian atas file */}
					{/* const isMobile = useMediaQuery(`(max-width: ${em(768)})`); */}

					<Box
						style={{
							position: "absolute",
							bottom: -20,
							left: 0,
							zIndex: 2,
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
								<Text size={isMobile ? "lg" : "xl"} c="white" fw={500}>
									CUAN adalah platform aman yang memungkinkan Anda mengelola poin
									permainan Anda.
								</Text>
								<Text size={isMobile ? "md" : "lg"} c="white">
									Anda dapat melakukan deposit, withdraw, dan memeriksa saldo Anda
									dengan mudah.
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
														CUAN menyediakan cara yang ramah pengguna
														dan aman untuk mengelola token game Anda,
														memberikan Anda lebih banyak kendali dan
														fleksibilitas.
													</Text>

													<Stack gap="sm" px="md">
														<Group
															gap="sm"
															align="flex-start"
															wrap="nowrap"
														>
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
																<IconShieldCheck
																	size={20}
																	color="white"
																/>
															</Box>
															<Text
																size="sm"
																c="#5D4037"
																ta="left"
																style={{ flex: 1 }}
															>
																Platform aman untuk mengelola poin
																permainan
															</Text>
														</Group>
														<Group
															gap="sm"
															align="flex-start"
															wrap="nowrap"
														>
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
																Mudah untuk melakukan deposit,
																withdraw, dan memantau saldo.
															</Text>
														</Group>
														<Group
															gap="sm"
															align="flex-start"
															wrap="nowrap"
														>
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
																<IconRocket
																	size={20}
																	color="white"
																/>
															</Box>
															<Text
																size="sm"
																c="#5D4037"
																ta="left"
																style={{ flex: 1 }}
															>
																Konversikan poin game menjadi uang
																tunai sungguhan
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
																fontFamily:
																	"'Sansita One', cursive",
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
																fontFamily:
																	"'Sansita One', cursive",
																fontWeight: 400,
																fontSize: rem(16),
																padding: "12px 20px",
																"&:hover": {
																	backgroundColor:
																		"rgba(44, 122, 138, 0.1)",
																},
															}}
														>
															Download Neoparty APK
														</Button>
													</Stack>
												</Stack>
											</Box>
										</Card>
									</Box>
								</Stack>
							) : (
								/* Desktop Layout - EXACTLY AS PROVIDED */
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
											shadow="xl"
											radius="xl"
											style={{
												backgroundColor: "#FFF8DC",
												minHeight: 400,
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
												<Stack
													gap="sm"
													style={{ width: "100%", maxWidth: 700 }}
												>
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
														CUAN menyediakan cara yang ramah pengguna
														dan aman untuk mengelola token game Anda,
														memberikan Anda lebih banyak kendali dan
														fleksibilitas.
													</Text>

													<Stack gap="md" ml={"14%"}>
														<Group
															gap="md"
															align="center"
															justify="left"
														>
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
																<IconShieldCheck
																	size={20}
																	color="white"
																/>
															</Box>
															<Text size="sm" c="#5D4037">
																Platform aman untuk mengelola poin
																permainan
															</Text>
														</Group>
														<Group
															gap="sm"
															align="center"
															justify="left"
														>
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
																Mudah untuk melakukan deposit,
																withdraw, dan memantau saldo.
															</Text>
														</Group>
														<Group
															gap="md"
															align="center"
															justify="left"
														>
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
																<IconRocket
																	size={20}
																	color="white"
																/>
															</Box>
															<Text size="sm" c="#5D4037">
																Konversikan poin game menjadi uang
																tunai sungguhan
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
																fontFamily:
																	"'Sansita One', cursive",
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
																fontFamily:
																	"'Sansita One', cursive",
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
								right: 300,
								top: 200,
							}}
						>
							<Image src={cloud_1} alt="Cloud" width={120} />
						</Box>
					)}
				</Box>

				{/* Panduan Section */}
				<Box py={{ base: 60, md: 100 }} id="panduan" style={{ position: "relative" }}>
					{/* Cat decoration - absolute position */}
					<Box
						style={{
							position: "absolute",
							right: isMobile ? -120 : 0,
							top: isMobile ? -180 : -100,
						}}
					>
						<Image
							src={panduan_cat}
							alt="CUAN Cat"
							height={isMobile ? 400 : 500}
							w={"auto"}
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
								{[
									{
										id: 1,
										title: "Cara Mendaftar",
										description: "Panduan lengkap registrasi akun",
										youtubeId: "IU5dSBOvz7Q", // Replace with actual YouTube ID
										thumbnail: thumb_wd, // Replace with actual thumbnail
									},
									{
										id: 2,
										title: "Cara Withdraw",
										description: "Proses penarikan chip ke uang",
										youtubeId: "LGYteBDPz-g", // Replace with actual YouTube ID
										thumbnail: thumb_wd, // Replace with actual thumbnail
									},
									{
										id: 3,
										title: "Cara Deposit",
										description: "Isi saldo untuk membeli chip",
										youtubeId: "F9j5OQv88vM", // Replace with actual YouTube ID
										thumbnail: device_left, // Replace with actual thumbnail
									},
									{
										id: 4,
										title: "Cara Mendaftar",
										description: "Panduan lengkap registrasi akun",
										youtubeId: "IU5dSBOvz7Q", // Replace with actual YouTube ID
										thumbnail: device_left, // This is image only, no video
									},
									{
										id: 5,
										title: "Cara Ganti Bahasa",
										description: "Panduan lengkap ganti bahasa",
										youtubeId: "KCZGlV97pvc", // Replace with actual YouTube ID
										thumbnail: device_left, // Replace with actual thumbnail
									},
									{
										id: 6,
										title: "Cara Ganti Password",
										description: "Panduan lengkap ganti password",
										youtubeId: "AWMKX-Cmmdg", // Replace with actual YouTube ID
										thumbnail: device_left, // Replace with actual thumbnail
									},
									{
										id: 7,
										title: "Cara Ganti Email",
										description: "Panduan lengkap ganti email",
										youtubeId: "-auDNBqeWtE", // Replace with actual YouTube ID
										thumbnail: device_left, // Replace with actual thumbnail
									},
									{
										id: 8,
										title: "Cara Install APK",
										description: "Proses install apk cuan",
										youtubeId: "tXXijj88Xow", // Replace with actual YouTube ID
										thumbnail: device_left, // Replace with actual thumbnail
									},
								].map((item) => (
									<Grid.Col key={item.id} span={{ base: 12, sm: 6, md: 3 }}>
										<Card
											shadow="xl"
											radius="lg"
											p={0}
											style={{
												backgroundColor: "white",
												overflow: "hidden",
												cursor: "pointer",
												transition: "transform 0.3s ease",
												"&:hover": {
													transform: "translateY(-5px)",
												},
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
												{item.youtubeId ? (
													<Box
														style={{
															position: "absolute",
															top: 0,
															left: 0,
															width: "100%",
															height: "100%",
														}}
														onMouseEnter={(e) => {
															const iframe =
																e.currentTarget.querySelector(
																	"iframe"
																);
															if (iframe) {
																iframe.style.display = "block";
																// Auto-play when hover
																iframe.src = `https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&mute=1`;
															}
														}}
														onMouseLeave={(e) => {
															const iframe =
																e.currentTarget.querySelector(
																	"iframe"
																);
															if (iframe) {
																iframe.style.display = "none";
																// Stop playing when mouse leave
																iframe.src = `https://www.youtube.com/embed/${item.youtubeId}`;
															}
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
																objectFit: "fill",
															}}
														/>
														{/* Number badge */}
														<Box
															style={{
																position: "absolute",
																top: 10,
																left: 10,
																width: 30,
																height: 30,
																borderRadius: "50%",
																backgroundColor:
																	"rgba(255, 255, 255, 0.9)",
																display: "flex",
																alignItems: "center",
																justifyContent: "center",
															}}
														>
															<Text size="sm" fw={700} c="#6EB5D0">
																{item.id}
															</Text>
														</Box>
														{/* YouTube iframe (hidden by default) */}
														<iframe
															style={{
																position: "absolute",
																top: 0,
																left: 0,
																width: "100%",
																height: "100%",
																border: "none",
																display: "none",
															}}
															src={`https://www.youtube.com/embed/${item.youtubeId}`}
															title={item.title}
															allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
															allowFullScreen
														/>
													</Box>
												) : (
													<Box
														style={{
															position: "absolute",
															top: 0,
															left: 0,
															width: "100%",
															height: "100%",
															display: "flex",
															alignItems: "center",
															justifyContent: "center",
														}}
													>
														<Image
															src={item.image}
															alt={item.title}
															style={{
																width: "60%",
																height: "auto",
															}}
														/>
														{/* Number badge */}
														<Box
															style={{
																position: "absolute",
																top: 10,
																left: 10,
																width: 30,
																height: 30,
																borderRadius: "50%",
																backgroundColor:
																	"rgba(255, 255, 255, 0.9)",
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
												)}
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
										"&:hover": {
											backgroundColor: "rgba(44, 122, 138, 0.1)",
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
						}}
					>
						<Box
							style={{
								width: 8,
								height: 8,
								borderRadius: "50%",
								backgroundColor: "white",
								marginBottom: 10,
							}}
						/>
						<Box
							style={{
								width: 8,
								height: 8,
								borderRadius: "50%",
								backgroundColor: "white",
								marginBottom: 10,
							}}
						/>
						<Box
							style={{
								width: 8,
								height: 8,
								borderRadius: "50%",
								backgroundColor: "white",
								marginBottom: 10,
							}}
						/>
						<Box
							style={{
								width: 8,
								height: 8,
								borderRadius: "50%",
								backgroundColor: "white",
							}}
						/>
					</Box>
				</Box>

				{/* Testimonials Section */}
				<TestimonialsSection />

				{/* FAQ Section */}
				<FAQSection />

				{/* Support Section */}
				<SupportSection />
				{/* Footer Section */}
				<FooterSection />
			</AppShell.Main>
			<CustomerCareButton liveChatUrl="https://tawk.to/chat/67f9111ed014271912746be8/1ioieloaf" />
		</AppShell>
	);
};

export default Layouts;
