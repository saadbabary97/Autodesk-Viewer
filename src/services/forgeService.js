class ForgeService {
  constructor(clientId, clientSecret) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.baseUrl = 'https://developer.api.autodesk.com';
  }

  // Get access token
  async getAccessToken() {
    try {
      const response = await fetch(`${this.baseUrl}/authentication/v1/authenticate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          client_id: this.clientId,
          client_secret: this.clientSecret,
          grant_type: 'client_credentials',
          scope: 'data:read viewables:read'
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.access_token;
    } catch (error) {
      console.error('Error getting access token:', error);
      throw error;
    }
  }

  // Upload file to Forge
  async uploadFile(file) {
    try {
      const accessToken = await this.getAccessToken();
      
      // Step 1: Create bucket
      const bucketKey = `bucket_${Date.now()}`;
      const createBucketResponse = await fetch(`${this.baseUrl}/oss/v2/buckets`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bucketKey: bucketKey,
          policyKey: 'transient'
        })
      });

      if (!createBucketResponse.ok) {
        throw new Error(`Failed to create bucket: ${createBucketResponse.status}`);
      }

      // Step 2: Upload file
      const objectKey = file.name;
      const uploadResponse = await fetch(`${this.baseUrl}/oss/v2/buckets/${bucketKey}/objects/${objectKey}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/octet-stream',
        },
        body: file
      });

      if (!uploadResponse.ok) {
        throw new Error(`Failed to upload file: ${uploadResponse.status}`);
      }

      // Step 3: Translate file
      const translateResponse = await fetch(`${this.baseUrl}/modelderivative/v2/designdata/job`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
          'x-ads-force': 'true'
        },
        body: JSON.stringify({
          input: {
            urn: Buffer.from(`urn:adsk.objects:os.object:${bucketKey}:${objectKey}`).toString('base64').replace(/=/g, '')
          },
          output: {
            formats: [
              {
                type: 'svf',
                views: ['2d', '3d']
              }
            ]
          }
        })
      });

      if (!translateResponse.ok) {
        throw new Error(`Failed to translate file: ${translateResponse.status}`);
      }

      const translateData = await translateResponse.json();
      return {
        urn: Buffer.from(`urn:adsk.objects:os.object:${bucketKey}:${objectKey}`).toString('base64').replace(/=/g, ''),
        jobId: translateData.urn
      };
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  }

  // Check translation status
  async checkTranslationStatus(jobId) {
    try {
      const accessToken = await this.getAccessToken();
      const response = await fetch(`${this.baseUrl}/modelderivative/v2/designdata/${jobId}/manifest`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error checking translation status:', error);
      throw error;
    }
  }
}

export default ForgeService;
