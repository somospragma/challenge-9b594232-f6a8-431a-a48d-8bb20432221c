import { S3 } from 'aws-sdk';
import { cloudConfig } from '../config/cloud';

const s3 = new S3({
  accessKeyId: cloudConfig.accessKeyId,
  secretAccessKey: cloudConfig.secretAccessKey,
  region: cloudConfig.region
});

export const uploadFile = async (file: File) => {
  const params = {
    Bucket: 'your-bucket-name',
    Key: file.name,
    Body: file
  };
  try {
    const data = await s3.upload(params).promise();
    return data.Location;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
};