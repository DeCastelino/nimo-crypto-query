const axios = require('axios');
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");
const { SESClient, SendEmailCommand } = require("@aws-sdk/client-ses");
const { v4: uuidv4 } = require('uuid');
const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const sesClient = new SESClient({});

exports.handler = async (event) => {
  // Get query parameter (e.g., ?coin=bitcoin)
  const coinId = event.queryStringParameters?.coin || 'bitcoin';
  const userEmail = ""; // ADD AWS SES VERIFIED EMAIL ADDRESS

  try {
    // Fetch Price from CoinGecko 
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=aud`;
    const response = await axios.get(url);
    const price = response.data[coinId]?.aud;

    if (!price) throw new Error("Invalid coin ID");

    // Save to History (DynamoDB) 
    const timestamp = new Date().toISOString();
    await docClient.send(new PutCommand({
      TableName: process.env.TABLE_NAME,
      Item: {
        id: uuidv4(),
        coin: coinId,
        price: price,
        date: timestamp
      }
    }));

    // Send Email (SES)
    await sesClient.send(new SendEmailCommand({
      Source: userEmail,
      Destination: { ToAddresses: [userEmail] },
      Message: {
        Subject: { Data: `Current Price of ${coinId}` },
        Body: { Text: { Data: `The price of ${coinId} is AUD $${price}` } }
      }
    }));

    return { statusCode: 200, body: JSON.stringify({ message: "Email sent", price }) };

  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};
