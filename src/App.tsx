import { useMemo } from 'react';
import { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { useTransactions } from './context/TransactionContext';
import { useAuth } from './hooks/useAuth';
import { clearTransactions, fetchTransactions } from './store/transactionSlice';
import { restoreSession } from './store/authSlice';
import { store } from './store/store';
import type { AppDispatch } from './store/store';
import Header from './components/Header';
import AuthPage from './pages/AuthPage';
import MetricCard from './components/MetricCard';
import TransactionForm from './components/forms/TransactionForm';
import SubscriptionForm from './components/forms/SubscriptionForm';
import ExpensePieChart from './components/charts/ExpensePieChart';
import MonthlyBarChart from './components/charts/MonthlyBarChart';
import AssetsAreaChart from './components/charts/AssetsAreaChart';
import SubscriptionList from './components/SubscriptionList';
import TransactionList from './components/TransactionList';
import { Wallet, TrendingUp, TrendingDown, PiggyBank, AlertTriangle, Loader2 } from 'lucide-react';

const Dashboard = () => {
  const { transactions, subscriptions, error: transactionError } = useTransactions();
  const { currentUser, loading } = useAuth();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    void dispatch(restoreSession());
  }, [dispatch]);

  useEffect(() => {
    if (currentUser) {
      void dispatch(fetchTransactions());
    } else {
      dispatch(clearTransactions());
    }
  }, [currentUser, dispatch]);

  const metrics = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let totalIncome = 0;
    let totalExpense = 0;
    let monthlyIncome = 0;
    let monthlyExpense = 0;

    transactions.forEach(t => {
      const d = new Date(t.date);
      if (t.type === 'income') {
        totalIncome += t.amount;
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          monthlyIncome += t.amount;
        }
      } else {
        totalExpense += t.amount;
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          monthlyExpense += t.amount;
        }
      }
    });

    const balance = totalIncome - totalExpense;
    const savingsRate = monthlyIncome > 0 ? ((monthlyIncome - monthlyExpense) / monthlyIncome) * 100 : 0;

    // Check next 7 days for subscription renewals
    const upcomingRenewals = subscriptions.filter(sub => {
      const nextDate = new Date(sub.nextBillingDate);
      const diffTime = nextDate.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays >= 0 && diffDays <= 7;
    });

    return {
      balance,
      monthlyIncome,
      monthlyExpense,
      savingsRate: savingsRate.toFixed(1),
      upcomingRenewals: upcomingRenewals.length
    };
  }, [transactions, subscriptions]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a0f2e] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-marigold animate-spin" />
      </div>
    );
  }

  if (!currentUser) {
    return <AuthPage />;
  }

  return (
    <div className="antialiased min-h-screen flex flex-col selection:bg-marigold selection:text-slate-900 relative overflow-x-hidden text-slate-100 font-sans">

      {/* Ambient Background - Warm Indian Colors */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        {/* Saffron glow - top left */}
        <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-saffron/30 blur-[150px] animate-pulse" style={{ animationDuration: '4s' }} />

        {/* Marigold glow - bottom right */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-marigold/25 blur-[140px] animate-pulse" style={{ animationDuration: '6s' }} />

        {/* Peacock blue glow - top right */}
        <div className="absolute top-[15%] right-[5%] w-[35%] h-[35%] rounded-full bg-peacock/20 blur-[120px] animate-pulse" style={{ animationDuration: '5s' }} />

        {/* Sunset orange accent */}
        <div className="absolute bottom-[30%] left-[10%] w-[25%] h-[25%] rounded-full bg-sunset/15 blur-[100px] animate-pulse" style={{ animationDuration: '7s' }} />

        {/* Decorative rangoli corners */}
        <div className="absolute top-0 left-0 w-32 h-32 opacity-20">
          <div className="absolute top-4 left-4 w-3 h-3 rounded-full bg-marigold animate-pulse" />
          <div className="absolute top-8 left-8 w-2 h-2 rounded-full bg-saffron animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="absolute top-12 left-12 w-2 h-2 rounded-full bg-peacock animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>

        <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
          <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-peacock animate-pulse" />
          <div className="absolute top-8 right-8 w-2 h-2 rounded-full bg-marigold animate-pulse" style={{ animationDelay: '0.3s' }} />
          <div className="absolute top-12 right-12 w-2 h-2 rounded-full bg-saffron animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>

      <Header />

      <main className="pt-28 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        {transactionError && (
          <div role="alert" className="rounded-xl border border-ruby/30 bg-ruby/10 px-4 py-3 text-sm text-ruby">
            {transactionError}
          </div>
        )}

        {/* Top Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Balance"
            value={`₹${metrics.balance.toLocaleString()}`}
            subValue="Lifetime Savings"
            icon={Wallet}
            color="blue"
            delay={0.1}
          />
          <MetricCard
            title="Monthly Income"
            value={`₹${metrics.monthlyIncome.toLocaleString()}`}
            subValue="This Month"
            icon={TrendingUp}
            color="green"
            delay={0.2}
          />
          <MetricCard
            title="Monthly Expenses"
            value={`₹${metrics.monthlyExpense.toLocaleString()}`}
            subValue="This Month"
            icon={TrendingDown}
            color="red"
            delay={0.3}
          />
          {metrics.upcomingRenewals > 0 ? (
            <MetricCard
              title="Next 7 Days"
              value={`${metrics.upcomingRenewals} Renewals`}
              subValue="Check Subscriptions"
              icon={AlertTriangle}
              color="orange"
              delay={0.4}
            />
          ) : (
            <MetricCard
              title="Savings Rate"
              value={`${metrics.savingsRate}%`}
              subValue="This Month"
              icon={PiggyBank}
              color="purple"
              delay={0.4}
            />
          )}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Row 1: Assets & Performance */}
          <div className="lg:col-span-7 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <AssetsAreaChart />
          </div>
          <div className="lg:col-span-5 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <MonthlyBarChart />
          </div>

          {/* Row 2: Breakdown & Subscription */}
          <div className="lg:col-span-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <ExpensePieChart />
          </div>
          <div className="lg:col-span-8 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <SubscriptionList />
          </div>
        </div>

        {/* Interaction Section: Forms & List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-6 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <TransactionForm />
            <SubscriptionForm />
          </div>
          <div className="lg:col-span-8 animate-slide-up" style={{ animationDelay: '0.7s' }}>
            <TransactionList />
          </div>
        </div>

      </main>
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
        <Dashboard />
    </Provider>
  );
}

export default App;
