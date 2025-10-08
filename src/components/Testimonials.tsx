import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  FlatList,
  TouchableWithoutFeedback,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Colors from "../configs/Colors";

const { width } = Dimensions.get("window");

interface Testimonial {
  id: number;
  title: string;
  text: string;
  rating: number;
  name: string;
  designation: string;
  image: string;
  color: "yellow" | "blue" | "red" | "gray" | "sky" | "purple";
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    title: "Lightning-Fast Transactions",
    text: "I like Sendit because you can get paid in crypto, there is a small number of competitors and very small commission fee!",
    rating: 4.5,
    name: "Anatolii",
    designation: "Creator",
    image: "https://via.placeholder.com/40x40",
    color: "yellow",
  },
  {
    id: 2,
    title: "Amazing Product Variety",
    text: "Since using Sendit as a platform it opens doors to a whole new way of selling that just wasn't possible. With its ease of use my customers can easily buy my products with stablecoins.",
    rating: 5,
    name: "My Digital Brain",
    designation: "Creator",
    image: "https://via.placeholder.com/40x40",
    color: "blue",
  },
  {
    id: 3,
    title: "Secure and Trustworthy",
    text: "Exceptional. Sendit Markets is truly a game-changer - the use of crypto payments will undoubtedly benefit digital creators worldwide.",
    rating: 5,
    name: "Calvin",
    designation: "Analyst",
    image: "https://via.placeholder.com/40x40",
    color: "red",
  },
  {
    id: 4,
    title: "User-Friendly Interface",
    text: "Sendit is really low friction tbh. The approval & listing process is pretty smooth compared to Shopify or gumroad.",
    rating: 4.5,
    name: "Ozo",
    designation: "Digital Artist",
    image: "https://via.placeholder.com/40x40",
    color: "yellow",
  },
  {
    id: 5,
    title: "Exceptional Customer Support",
    text: "The platform's seamless wallet integration and top-notch service make it my go-to for crypto collectibles!",
    rating: 5,
    name: "Anna Wilson",
    designation: "Crypto Trader",
    image: "https://via.placeholder.com/40x40",
    color: "gray",
  },
  {
    id: 6,
    title: "Innovative and Fun Experience",
    text: "Sendit Marketplace makes trading digital assets so enjoyable! The platform's innovative features, like real-time bidding and curated collections, kept me engaged.",
    rating: 4.5,
    name: "Sophie Turner",
    designation: "Content Creator",
    image: "https://via.placeholder.com/40x40",
    color: "purple",
  },
];

const getAvatarColor = (color: string) => {
  const colors = {
    yellow: "#FEF3C7",
    blue: "#DBEAFE",
    red: "#FEE2E2",
    gray: "#F3F4F6",
    sky: "#E0F2FE",
    purple: "#F3E8FF",
  };
  return colors[color as keyof typeof colors] || colors.gray;
};

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  return (
    <View style={styles.starContainer}>
      {[...Array(5)].map((_, index) => {
        if (index < fullStars) {
          return <Icon key={index} name="star" size={16} color="#FCD34D" />;
        } else if (index === fullStars && hasHalfStar) {
          return (
            <Icon key={index} name="star-half" size={16} color="#FCD34D" />
          );
        } else {
          return (
            <Icon key={index} name="star-border" size={16} color="#D1D5DB" />
          );
        }
      })}
    </View>
  );
};

export const Testimonials: React.FC = () => {
  const flatListRef = useRef<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<any>(null);

  // Auto-scroll functionality
  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % testimonials.length;

          if (flatListRef.current) {
            flatListRef.current.scrollToIndex({
              index: nextIndex,
              animated: true,
            });
          }

          return nextIndex;
        });
      }, 4000); // Change every 4 seconds
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPaused]);

  // Clean up interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleTouchStart = () => {
    setIsPaused(true);
  };

  const handleTouchEnd = () => {
    setIsPaused(false);
  };

  const onScrollToIndexFailed = (info: any) => {
    // Handle scroll to index failure
    setTimeout(() => {
      flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
    }, 500);
  };

  const renderTestimonial = (item: Testimonial, index: number) => (
    <TouchableWithoutFeedback
      key={`${item.id}-${index}`}
      onPressIn={handleTouchStart}
      onPressOut={handleTouchEnd}
    >
      <View style={styles.testimonialCard}>
        <View style={styles.cardContent}>
          <StarRating rating={item.rating} />

          <View style={styles.textContent}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text} numberOfLines={4}>
              {item.text}
            </Text>
          </View>

          <View style={styles.authorContainer}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: getAvatarColor(item.color) },
              ]}
            >
              <Image
                source={require("../assets/images/avatar/arthur.png")}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            </View>
            <View style={styles.authorInfo}>
              <Text style={styles.authorName}>{item.name}</Text>
              <Text style={styles.authorDesignation}>{item.designation}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Here's what our customers say</Text>

      <View style={styles.testimonialContainer}>
        <FlatList
          ref={flatListRef}
          data={testimonials}
          renderItem={({
            item,
            index,
          }: {
            item: Testimonial;
            index: number;
          }) => (
            <TouchableWithoutFeedback
              onPressIn={handleTouchStart}
              onPressOut={handleTouchEnd}
            >
              {renderTestimonial(item, index)}
            </TouchableWithoutFeedback>
          )}
          keyExtractor={(item: Testimonial) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled={false}
          snapToInterval={width * 0.85 + 16} // Card width + margin
          snapToAlignment="start"
          decelerationRate="fast"
          contentContainerStyle={{ paddingHorizontal: 16 }}
          onScrollToIndexFailed={onScrollToIndexFailed}
          getItemLayout={(_data: any, index: number) => ({
            length: width * 0.85 + 16,
            offset: (width * 0.85 + 16) * index,
            index,
          })}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    backgroundColor: "#E0FAEC",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.primaryFont,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  testimonialContainer: {
    minHeight: 220,
  },
  testimonialCard: {
    width: width * 0.85,
    minHeight: 200,
    marginRight: 16,
    backgroundColor: Colors.white,
    borderRadius: 12,
    shadowColor: Colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
  },
  starContainer: {
    flexDirection: "row",
    marginBottom: 12,
  },
  textContent: {
    flex: 1,
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.primaryFont,
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    color: Colors.lightFont,
    lineHeight: 20,
  },
  authorContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.primaryFont,
    marginBottom: 2,
  },
  authorDesignation: {
    fontSize: 12,
    color: Colors.lightFont,
  },
});

export default Testimonials;
