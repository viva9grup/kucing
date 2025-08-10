import React from "react";
import { Carousel } from "@mantine/carousel";
import { Box, Image, useMantineTheme, LoadingOverlay, Text } from "@mantine/core";
import { useBanners } from "../hooks/useBanners";

const HeroSection = ({ isMobile }) => {
  const theme = useMantineTheme();
  const { banners, loading, error, handleBannerClick } = useBanners();

  // Filter active banners based on date
  const activeBanners = banners.filter(banner => {
    const now = new Date();
    const startDate = new Date(banner.start_date);
    const endDate = banner.end_date ? new Date(banner.end_date) : null;
    
    return startDate <= now && (!endDate || endDate >= now);
  });

  // Function to get appropriate image based on device
  const getBannerImage = (banner) => {
    if (isMobile && banner.mobile_image) {
      return banner.mobile_image;
    }
    if (!isMobile && banner.desktop_image) {
      return banner.desktop_image;
    }
    return banner.banner;
  };

  // RESPONSIVE: Mobile unchanged, Desktop full width
  const getCarouselHeight = () => {
    const screenWidth = window.innerWidth;
    
    if (isMobile) {
      // MOBILE: UNCHANGED - Keep original responsive behavior
      const mobileRatio = 354 / 354; // 1:1 square
      let containerWidth;
      
      // Dynamic width based on screen size (ORIGINAL MOBILE CODE)
      if (screenWidth <= 320) {
        containerWidth = screenWidth - 24; // Small phones (iPhone SE)
      } else if (screenWidth <= 375) {
        containerWidth = screenWidth - 32; // Standard phones
      } else if (screenWidth <= 414) {
        containerWidth = screenWidth - 40; // Large phones
      } else {
        containerWidth = Math.min(390, screenWidth - 48); // Extra large phones/tablets
      }
      
      const squareHeight = Math.round(containerWidth / mobileRatio);
      
      console.log('📱 MOBILE BANNER (UNCHANGED):', {
        screenWidth,
        containerWidth,
        aspectRatio: '1:1 (Responsive Square)',
        calculatedHeight: squareHeight,
        device: screenWidth <= 320 ? 'Small' : screenWidth <= 375 ? 'Standard' : screenWidth <= 414 ? 'Large' : 'XL'
      });
      
      return squareHeight;
    } else {
      // DESKTOP: FULL WIDTH - New behavior
      const desktopRatio = 3310 / 1080; // ≈3.06:1
      const containerWidth = screenWidth; // ✅ FULL WIDTH for desktop only
      const wideHeight = Math.round(containerWidth / desktopRatio);
      
      console.log('💻 DESKTOP BANNER (FULL WIDTH):', {
        screenWidth,
        containerWidth,
        aspectRatio: '3.06:1 (Full Width Desktop)',
        calculatedHeight: wideHeight,
        fullWidth: true
      });
      
      return wideHeight;
    }
  };

  // RESPONSIVE: Mobile unchanged, Desktop full width
  const getImageStyles = (banner) => {
    const screenWidth = window.innerWidth;
    
    return {
      objectFit: "cover",
      objectPosition: "center",
      // MOBILE: Keep original responsive width behavior
      // DESKTOP: Always full width
      width: isMobile ? 
        (screenWidth <= 375 ? "105%" : screenWidth <= 414 ? "102%" : "100%") : 
        "100%", // Desktop always 100%
      height: "100%",
      cursor: banner.action_type !== 'none' ? 'pointer' : 'default',
      transition: "all 0.3s ease",
      // MOBILE: Keep aspect ratio, DESKTOP: Remove restrictions
      aspectRatio: isMobile ? "1 / 1" : undefined,
      // MOBILE: Keep original centering behavior
      marginLeft: isMobile && screenWidth <= 375 ? "-2.5%" : 
                  isMobile && screenWidth <= 414 ? "-1%" : "0",
      // RESPONSIVE SCALING: Scale on hover for better interaction
      "&:hover": {
        transform: "scale(1.02)",
      },
    };
  };

  // RESPONSIVE: Mobile unchanged, Desktop full width
  const getContainerStyles = () => {
    const height = getCarouselHeight();
    const screenWidth = window.innerWidth;
    
    return {
      width: "100%",
      height: `${height}px`,
      borderRadius: theme.radius.xl,
      overflow: "hidden",
      backgroundColor: "transparent",
      // MOBILE: Keep original responsive sizing
      // DESKTOP: Full width
      aspectRatio: isMobile ? "1 / 1" : undefined,
      maxWidth: isMobile ? 
        (screenWidth <= 320 ? "296px" : 
         screenWidth <= 375 ? "343px" : 
         screenWidth <= 414 ? "374px" : "390px") : 
        "none", // Desktop: no restrictions
      // MOBILE: Keep centering, DESKTOP: No centering
      margin: isMobile ? "0 auto" : "0",
      position: "relative",
      // RESPONSIVE SHADOW: Dynamic shadow based on screen size
      boxShadow: isMobile ? 
        "0 4px 12px rgba(0, 0, 0, 0.1)" : 
        "0 8px 24px rgba(0, 0, 0, 0.08)",
    };
  };

  // RESPONSIVE: Mobile unchanged, Desktop adapted
  const getCarouselStyles = () => {
    const screenWidth = window.innerWidth;
    
    return {
      root: {
        ...getContainerStyles(),
        zIndex: 2,
      },
      slide: {
        display: 'flex',
        // MOBILE: Keep original centering, DESKTOP: Full stretch
        alignItems: isMobile ? 'center' : 'stretch',
        justifyContent: isMobile ? 'center' : 'stretch',
        overflow: 'hidden',
        position: 'relative',
      },
      viewport: {
        borderRadius: theme.radius.xl,
        // MOBILE: Keep aspect ratio, DESKTOP: Remove restrictions
        aspectRatio: isMobile ? "1 / 1" : undefined,
        overflow: 'hidden',
      },
      indicator: {
        backgroundColor: "rgba(255, 255, 255, 0.7)",
        // MOBILE: Keep original responsive sizing
        width: isMobile ? 
          (screenWidth <= 375 ? 6 : 8) : 
          (screenWidth <= 1024 ? 10 : 12),
        height: isMobile ? 3 : 4,
        borderRadius: "50px",
        transition: "all 300ms ease",
        "&[data-active]": {
          width: isMobile ? 
            (screenWidth <= 375 ? 20 : 24) : 
            (screenWidth <= 1024 ? 32 : 40),
          backgroundColor: "#4BA3A8",
        },
      },
      indicators: {
        // MOBILE: Keep original responsive positioning
        bottom: isMobile ? 
          (screenWidth <= 375 ? 8 : 12) : 
          (screenWidth <= 1024 ? 16 : 20),
        gap: isMobile ? 3 : 6,
      },
      control: {
        backgroundColor: "rgba(75, 163, 168, 0.85)",
        color: "white",
        border: "none",
        borderRadius: "50%",
        // MOBILE: Keep original responsive control sizing
        width: isMobile ? 
          (screenWidth <= 375 ? 36 : 40) : 
          (screenWidth <= 1024 ? 40 : 44),
        height: isMobile ? 
          (screenWidth <= 375 ? 36 : 40) : 
          (screenWidth <= 1024 ? 40 : 44),
        transition: "all 200ms ease",
        "&:hover": {
          backgroundColor: "rgba(75, 163, 168, 1)",
          transform: "scale(1.1)",
        },
        "&[data-inactive]": {
          opacity: 0.4,
        },
      },
    };
  };

  if (loading) {
    return (
      <Box 
        px={isMobile ? { base: "xs", sm: "sm", md: "md" } : 0} 
        py="sm" 
        pos="relative"
      > {/* ✅ Mobile: Keep padding, Desktop: No padding */}
        <Box style={getContainerStyles()}>
          <LoadingOverlay 
            visible={true} 
            style={{ borderRadius: theme.radius.xl }}
            overlayProps={{ backgroundOpacity: 0.1 }}
          />
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box px={isMobile ? { base: "xs", sm: "sm", md: "md" } : 0} py="sm">
        {/* ✅ Mobile: Keep padding, Desktop: No padding */}
        <Box style={{
          ...getContainerStyles(),
          backgroundColor: "rgba(255, 0, 0, 0.05)",
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: "1px solid rgba(255, 0, 0, 0.2)",
        }}>
          <Text c="red" size={isMobile ? "sm" : "lg"} ta="center" fw={500}>
            Unable to load banners
          </Text>
        </Box>
      </Box>
    );
  }

  if (activeBanners.length === 0) {
    return (
      <Box px={isMobile ? { base: "xs", sm: "sm", md: "md" } : 0} py="sm">
        {/* ✅ Mobile: Keep padding, Desktop: No padding */}
        <Box style={{
          ...getContainerStyles(),
          backgroundColor: "rgba(0, 0, 0, 0.02)",
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: "1px solid rgba(0, 0, 0, 0.1)",
        }}>
          <Text c="dimmed" size={isMobile ? "sm" : "lg"} ta="center" fw={400}>
            No active banners
          </Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box px={isMobile ? { base: "xs", sm: "sm", md: "md" } : 20} py="sm">
      {/* ✅ Mobile: Keep original padding, Desktop: No padding */}
      <Carousel
        withIndicators={activeBanners.length > 1}
        height={getCarouselHeight()}
        withControls={activeBanners.length > 1}
        loop
        styles={getCarouselStyles()}
        slideSize="100%"
        align="center"
      >
        {activeBanners.map((banner) => {
          const bannerImage = getBannerImage(banner);
          
          return (
            <Carousel.Slide key={banner.id}>
              <Image
                src={bannerImage}
                alt={`Banner ${banner.id}`}
                height="100%"
                width="100%"
                style={getImageStyles(banner)}
                onClick={() => {
                  if (banner.action_type !== 'none') {
                    handleBannerClick(banner.id);
                  }
                }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  console.warn(`Banner ${banner.id} image failed to load`);
                }}
              />
            </Carousel.Slide>
          );
        })}
      </Carousel>
    </Box>
  );
};

export default HeroSection;