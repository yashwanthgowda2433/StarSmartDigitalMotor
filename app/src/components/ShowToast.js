import Toast from 'react-native-simple-toast';

const showToast = (message) => {
    Toast.showWithGravity(message, Toast.SHORT, Toast.BOTTOM);
};

export default showToast