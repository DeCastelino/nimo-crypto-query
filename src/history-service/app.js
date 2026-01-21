const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, ScanCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  try {
    // Scan returns all items. In a real app with millions of records, use Query instead.
    const command = new ScanCommand({ TableName: process.env.TABLE_NAME });
    const response = await docClient.send(command);

    return {
      statusCode: 200,
      body: JSON.stringify(response.Items)
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};
