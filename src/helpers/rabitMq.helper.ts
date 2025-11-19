import * as amqp from 'amqplib/callback_api';
import * as CM from '../constant/response';

class RabbitMq {
  private channel: amqp.Channel | undefined;

  constructor() {
    // this.connect();
  }

  public async connect() {
    try {
      let connectionUrl = CM.RABBITMQ.RABITMQ_CON_URL;
      amqp.connect(connectionUrl, (err, conn) => {
        if (err) {
          console.log('ERROR WHILE CONNECTING RABBIT MQ::', err);
          return false;
        } else
          conn?.createChannel((error, ch) => {
            if (error) {
              console.log('ERROR WHILE CONNECTING RABBIT CHANNEL::', error);
              return false;
            } else {
              console.log('SUCCESSFULLY CONNECTED TO RABBITMQ');
              this.channel = ch;
            }
          });
      });
    } catch (error) {
      console.log('error while connecting rabbit', error);
      return false;
    }
  }

  consumeQueue = (queue: string) => {
    return new Promise((resolve) => {
      if (this.channel)
        this.channel.consume(
          queue,
          (msg: amqp.Message | null) => {
            if (msg) {
              const mdata = msg.content;
              const data = mdata.toString();

              if (this.channel) this.channel.ack(msg);
              resolve(data);
            }
          },
          { noAck: false }
        );
    });
  };

  sendToqueue = async (queue: string, data: any) => {
    try {
      if (this.channel)
        this.channel.sendToQueue(`${queue}`, Buffer.from(data), {
          persistent: true,
        });
    } catch (error) {
      console.log('rabbit create queue error is ', error, queue.toString());
      return false;
    }
  };

  public async deleteQueue(queue: string) {
    try {
      if (this.channel) this.channel.deleteQueue(queue);
    } catch (error) {
      console.log('ERROR WHILE DELETING QUEUE::', error);
      return false;
    }
  }

  public async assertQueue(queue: string) {
    try {
      if (this.channel) this.channel.assertQueue(queue, { durable: false });
    } catch (error) {
      console.log('ERROR WHILE ASSERTING QUEUE::', error);
      return false;
    }
  }
}
export default new RabbitMq();
