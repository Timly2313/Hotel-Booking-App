import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

const HotelDetailsScreen = ({ route, navigation }) => {
  const { hotel } = route.params;
  const { user } = useAuth();

  const [reviews] = useState([
    { id: '1', userName: 'Timly', rating: 5, comment: 'Amazing hotel with great service!', date: '2024-01-15' },
    { id: '2', userName: 'Edson', rating: 4, comment: 'Good location and friendly staff.', date: '2024-01-10' },
  ]);

  const handleBookNow = () => {
    if (!user) {
      Alert.alert(
        'Sign In Required',
        'Please sign in to book a hotel',
        [{ text: 'Cancel', style: 'cancel' }, { text: 'Sign In', onPress: () => navigation.navigate('Auth') }]
      );
      return;
    }
    navigation.navigate('Booking', { hotel });
  };

  const handleAddReview = () => {
    if (!user) {
      Alert.alert('Sign In Required', 'Please sign in to add a review');
      return;
    }
    navigation.navigate('Review', { hotel });
  };

  const renderStars = (rating) => '⭐'.repeat(rating);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Full-width Hotel Image */}
        <Image source={hotel.image} style={styles.hotelImage} resizeMode="cover" />

        {/* Hotel Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.hotelName}>{hotel.name}</Text>
          <Text style={styles.hotelLocation}>{hotel.location}</Text>
          <Text style={styles.rating}>⭐ {hotel.rating}</Text>
        </View>

        {/* Description Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.sectionText}>
            Beautiful {hotel.name.toLowerCase()} with amazing amenities and great service. Perfect for your next vacation or business trip.
          </Text>
        </View>

        {/* Amenities Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Amenities</Text>
          <View style={styles.amenitiesContainer}>
            {hotel.amenities.map((amenity, index) => (
              <View key={index} style={styles.amenity}>
                <Text style={styles.amenityText}>✓ {amenity}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Pricing Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pricing</Text>
          <Text style={styles.price}>${hotel.price} / night</Text>
        </View>

        {/* Reviews Section */}
        <View style={styles.section}>
          <View style={styles.reviewsHeader}>
            <Text style={styles.sectionTitle}>Guest Reviews</Text>
            <TouchableOpacity onPress={handleAddReview}>
              <Text style={styles.addReviewText}>Add Review</Text>
            </TouchableOpacity>
          </View>

          {reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Text style={styles.reviewerName}>{review.userName}</Text>
                <Text style={styles.reviewRating}>{renderStars(review.rating)}</Text>
              </View>
              <Text style={styles.reviewText}>{review.comment}</Text>
              <Text style={styles.reviewDate}>{new Date(review.date).toLocaleDateString()}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Book Now Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerPrice}>${hotel.price} / night</Text>
        <TouchableOpacity style={styles.bookButton} onPress={handleBookNow}>
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3e8ff', // light purple paper shade
  },
  hotelImage: {
    width: '100%',
    height: 250,
  },
  infoContainer: {
    padding: 16,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: -40,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  hotelName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#7b3fe4', // purple accent
  },
  hotelLocation: {
    fontSize: 14,
    color: '#666',
    marginVertical: 4,
  },
  rating: {
    fontSize: 16,
    color: '#8e44ad', // deeper purple
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7b3fe4',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  amenity: {
    backgroundColor: '#f0e5ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 6,
  },
  amenityText: {
    color: '#7b3fe4',
    fontSize: 12,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7b3fe4',
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  addReviewText: {
    color: '#8e44ad',
    fontWeight: '600',
  },
  reviewCard: {
    backgroundColor: '#f8f0ff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  reviewerName: {
    fontWeight: 'bold',
    color: '#7b3fe4',
  },
  reviewRating: {
    color: '#8e44ad',
  },
  reviewText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  reviewDate: {
    fontSize: 12,
    color: '#666',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 5,
  },
  footerPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7b3fe4',
  },
  bookButton: {
    backgroundColor: '#7b3fe4',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 30,
  },
  bookButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default HotelDetailsScreen;
