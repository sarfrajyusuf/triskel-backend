import * as cron from 'cron';
const runTime = '0 5 */30 * *'; //30 days
// const runTime = "*/10 * * * * *"; //10 sec
import * as Model from '../models/index';

const CronJob = cron.CronJob;
class CronService {
  constructor() {
    // this.cronFn();
    // this.myCronJob();
  }

  cronFn = () => {
    const job = new CronJob(
      '*/30 * * * *',
      async () => {
        job.stop();
        console.log('CRON WORKING AFTER EVERY 30 SECONDS::');
        //Function
        job.start();
      },
      null,
      true,
      'America/Los_Angeles'
    );
  };

  public myCronJob() {
    new CronJob(
      '*/3 * * * * *',
      async () => {
        console.log('new cron job::: in every 3 seconds');
      },
      null,
      true,
      'America/Los_Angeles'
    );
  }
}
export default CronService;
